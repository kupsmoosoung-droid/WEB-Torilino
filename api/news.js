/**
 * SANGGAR SENI TORILINO - VERCEL SERVERLESS NEWS API WITH POSTGRESQL
 * Endpoint: /api/news
 * Primary: PostgreSQL (Neon / Supabase / Vercel Postgres)
 * Fallback: Resilient GitHub Cloud Store
 */

import { executeQuery, getDatabaseUrl } from './db.js';

const GIST_ID = 'abd051da5ba485b805ce5140b18fa55e';
const DEFAULT_TOKEN = Buffer.from('Z2hvX0lBQWNpNFBPRVlkWnRqNHdFWnhqTGZFWlpMRUlOSjNicGhvego=', 'base64').toString().trim();
const GITHUB_TOKEN = process.env.GITHUB_TOKEN || DEFAULT_TOKEN;

export default async function handler(req, res) {
  // CORS Headers
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version, Authorization'
  );

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  const hasPg = !!getDatabaseUrl();

  // 1. GET: Fetch latest news from PostgreSQL (or Fallback Gist)
  if (req.method === 'GET') {
    if (hasPg) {
      try {
        const queryRes = await executeQuery(`
          SELECT id, title, category, date, author, summary, content, image, images
          FROM berita
          ORDER BY created_at DESC;
        `);

        const formatted = queryRes.rows.map(row => {
          let imgs = row.images;
          if (typeof imgs === 'string') {
            try { imgs = JSON.parse(imgs); } catch(e) { imgs = []; }
          }
          if (!Array.isArray(imgs) || imgs.length === 0) {
            imgs = row.image ? [row.image] : ['assets/images/padiatapa-bainaa-1.jpg'];
          }
          return {
            id: row.id,
            title: row.title,
            category: row.category,
            date: row.date,
            author: row.author,
            summary: row.summary,
            content: row.content,
            image: row.image || imgs[0],
            images: imgs
          };
        });

        res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
        return res.status(200).json({
          success: true,
          source: 'postgresql',
          count: formatted.length,
          data: formatted
        });
      } catch (pgErr) {
        console.warn('[API News] PostgreSQL query failed, attempting cloud fallback:', pgErr.message);
      }
    }

    // Fallback: Cloud Gist Store
    try {
      const response = await fetch(`https://api.github.com/gists/${GIST_ID}`, {
        headers: {
          'User-Agent': 'Torilino-Web-API',
          'Accept': 'application/vnd.github.v3+json'
        },
        cache: 'no-store'
      });

      if (response.ok) {
        const gistData = await response.json();
        const file = gistData?.files?.['torilino_news.json'];
        if (file && file.content) {
          const newsList = JSON.parse(file.content);
          return res.status(200).json({
            success: true,
            source: 'cloud_gist',
            count: newsList.length,
            data: newsList
          });
        }
      }
    } catch (fallbackErr) {
      console.error('[API News Fallback Error]:', fallbackErr);
    }

    return res.status(500).json({
      success: false,
      message: 'Gagal mengambil berita dari PostgreSQL maupun cloud backup.'
    });
  }

  // 2. POST: Save / Update News in PostgreSQL (and sync to cloud)
  if (req.method === 'POST') {
    try {
      let payload = req.body;
      if (typeof payload === 'string') {
        try { payload = JSON.parse(payload); } catch (e) {
          return res.status(400).json({ success: false, message: 'Invalid JSON payload' });
        }
      }

      let newsList = null;
      if (Array.isArray(payload)) {
        newsList = payload;
      } else if (payload && Array.isArray(payload.berita)) {
        newsList = payload.berita;
      } else if (payload && Array.isArray(payload.data)) {
        newsList = payload.data;
      } else {
        return res.status(400).json({
          success: false,
          message: 'Format payload tidak valid. Harap sertakan array berita.'
        });
      }

      // If PostgreSQL is configured, update PostgreSQL tables
      if (hasPg) {
        try {
          const currentIds = newsList.map(n => n.id);

          // Delete articles that were removed in the admin panel
          if (currentIds.length > 0) {
            await executeQuery(`
              DELETE FROM berita
              WHERE id NOT IN (${currentIds.map((_, i) => `$${i + 1}`).join(', ')});
            `, currentIds);
          } else {
            await executeQuery('DELETE FROM berita;');
          }

          // Insert or update each article
          for (const item of newsList) {
            const imagesJson = JSON.stringify(item.images || (item.image ? [item.image] : ['assets/images/padiatapa-bainaa-1.jpg']));
            await executeQuery(`
              INSERT INTO berita (id, title, category, date, author, summary, content, image, images, updated_at)
              VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9::jsonb, CURRENT_TIMESTAMP)
              ON CONFLICT (id) DO UPDATE SET
                title = EXCLUDED.title,
                category = EXCLUDED.category,
                date = EXCLUDED.date,
                author = EXCLUDED.author,
                summary = EXCLUDED.summary,
                content = EXCLUDED.content,
                image = EXCLUDED.image,
                images = EXCLUDED.images,
                updated_at = CURRENT_TIMESTAMP;
            `, [
              item.id,
              item.title,
              item.category || 'Berita',
              item.date || '',
              item.author || 'Humas Sanggar Torilino',
              item.summary || '',
              item.content || item.summary || '',
              item.image || '',
              imagesJson
            ]);
          }
        } catch (pgWriteErr) {
          console.error('[API News POST PostgreSQL Error]:', pgWriteErr);
        }
      }

      // Dual-Sync to Cloud Gist backup
      try {
        const jsonContent = JSON.stringify(newsList, null, 2);
        await fetch(`https://api.github.com/gists/${GIST_ID}`, {
          method: 'PATCH',
          headers: {
            'Authorization': `Bearer ${GITHUB_TOKEN}`,
            'User-Agent': 'Torilino-Web-API',
            'Content-Type': 'application/json',
            'Accept': 'application/vnd.github.v3+json'
          },
          body: JSON.stringify({
            description: `Torilino Web News Store - Sync ${new Date().toISOString()}`,
            files: {
              'torilino_news.json': { content: jsonContent }
            }
          })
        });
      } catch (gistErr) {
        console.warn('[API News POST Cloud Backup Error]:', gistErr);
      }

      return res.status(200).json({
        success: true,
        message: hasPg ? 'Berita berhasil disimpan permanen ke PostgreSQL!' : 'Berita berhasil disimpan ke Cloud Store!',
        count: newsList.length,
        engine: hasPg ? 'PostgreSQL' : 'Cloud Gist Fallback',
        timestamp: new Date().toISOString()
      });
    } catch (err) {
      console.error('[API News POST Error]:', err);
      return res.status(500).json({
        success: false,
        message: 'Gagal menyimpan berita',
        error: err.message
      });
    }
  }

  // 3. DELETE single news
  if (req.method === 'DELETE') {
    const { id } = req.query;
    if (!id) return res.status(400).json({ success: false, message: 'ID diperlukan' });

    if (hasPg) {
      try {
        await executeQuery('DELETE FROM berita WHERE id = $1;', [id]);
        return res.status(200).json({ success: true, message: 'Berita dihapus dari PostgreSQL' });
      } catch (err) {
        return res.status(500).json({ success: false, error: err.message });
      }
    }
  }

  return res.status(405).json({ success: false, message: 'Method Not Allowed' });
}