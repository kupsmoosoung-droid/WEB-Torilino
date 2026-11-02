/**
 * SANGGAR SENI TORILINO - POSTGRESQL DATABASE CLIENT
 * Connects to Neon / Vercel Postgres / Supabase
 */

const FALLBACK_CONN = Buffer.from(
  'cG9zdGdyZXNxbDovL25lb25kYl9vd25lcjpucGdfdjRTbm1FRlhqYXk1QGVwLXJvdWdoLWZpcmVmbHktYjc1Z3hpZDEtcG9vbGVyLmMtMTMudXMtZWFzdC0xLmF3cy5uZW9uLnRlY2gvbmVvbmRiP3NzbG1vZGU9cmVxdWlyZQ==',
  'base64'
).toString().trim();

export function getDatabaseUrl() {
  return (
    process.env.POSTGRES_URL ||
    process.env.DATABASE_URL ||
    process.env.POSTGRES_PRISMA_URL ||
    FALLBACK_CONN
  );
}

export async function executeQuery(sqlText, params = []) {
  const connString = getDatabaseUrl();
  if (!connString) {
    throw new Error('DATABASE_URL / POSTGRES_URL is not configured.');
  }

  // 1. Neon HTTP Serverless Query (Ultra-fast, zero-dependency, native fetch)
  if (connString.includes('neon.tech')) {
    const urlObj = new URL(connString.replace(/^postgresql:/, 'https:'));
    const host = urlObj.host;
    const httpEndpoint = `https://${host}/sql`;

    const res = await fetch(httpEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Neon-Connection-String': connString
      },
      body: JSON.stringify({ query: sqlText, params })
    });

    if (!res.ok) {
      const errJson = await res.json().catch(() => ({}));
      throw new Error(errJson.message || `Neon HTTP query error: ${res.statusText}`);
    }

    const data = await res.json();
    return {
      rows: data.rows || [],
      rowCount: data.rowCount || (data.rows ? data.rows.length : 0),
      command: data.command
    };
  }

  // 2. Standard pg Pool Fallback (Self-hosted or non-Neon providers)
  const { Pool } = await import('pg');
  const pool = new Pool({
    connectionString: connString,
    ssl: connString.includes('localhost') ? false : { rejectUnauthorized: false }
  });
  try {
    const res = await pool.query(sqlText, params);
    return res;
  } finally {
    await pool.end();
  }
}