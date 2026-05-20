import { NextResponse } from 'next/server';
import { pool } from '@/lib/db';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category');
    const limit = Math.min(parseInt(searchParams.get('limit') || '20'), 50);

    const params: (string | number)[] = [];
    let query = `
      SELECT id, source, title, summary, category, sentiment, keywords, url, published_at, created_at
      FROM articles
      WHERE summary IS NOT NULL
    `;

    if (category && category !== 'all') {
      params.push(category);
      query += ` AND category = $${params.length}`;
    }

    params.push(limit);
    query += ` ORDER BY created_at DESC LIMIT $${params.length}`;

    const { rows } = await pool.query(query, params);
    return NextResponse.json(rows);
  } catch (err) {
    console.error('[API /articles]', err);
    return NextResponse.json([], { status: 500 });
  }
}
