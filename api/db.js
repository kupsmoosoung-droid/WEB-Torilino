/**
 * SANGGAR SENI TORILINO - POSTGRESQL DATABASE CLIENT
 * Connects to PostgreSQL (Neon, Supabase, Vercel Postgres, or Self-Hosted)
 */

import { neon } from '@neondatabase/serverless';
import pg from 'pg';

export function getDatabaseUrl() {
  return process.env.POSTGRES_URL || process.env.DATABASE_URL || process.env.POSTGRES_PRISMA_URL;
}

export async function executeQuery(sqlText, params = []) {
  const connString = getDatabaseUrl();
  if (!connString) {
    throw new Error('DATABASE_URL / POSTGRES_URL is not configured in environment variables.');
  }

  // 1. Neon / Vercel Postgres Serverless HTTP mode
  if (connString.includes('neon.tech') || connString.includes('vercel-storage.com')) {
    const sql = neon(connString);
    const rows = await sql(sqlText, params);
    return { rows, rowCount: rows.length };
  }

  // 2. Standard PostgreSQL pool (Supabase, Railway, Render, etc.)
  const { Pool } = pg;
  const pool = new Pool({
    connectionString: connString,
    ssl: connString.includes('localhost') ? false : { rejectUnauthorized: false }
  });

  try {
    const result = await pool.query(sqlText, params);
    return result;
  } finally {
    await pool.end();
  }
}