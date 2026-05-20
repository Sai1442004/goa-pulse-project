import { NextResponse } from 'next/server';
import { pool } from '@/lib/db';

export async function GET() {
  try {
    const { rows } = await pool.query(`
      SELECT *
      FROM events
      WHERE event_date > NOW() OR event_date IS NULL
      ORDER BY event_date ASC NULLS LAST
      LIMIT 10
    `);
    return NextResponse.json(rows);
  } catch (err) {
    console.error('[API /events]', err);
    return NextResponse.json([], { status: 500 });
  }
}
