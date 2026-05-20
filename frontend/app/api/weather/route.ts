import { NextResponse } from 'next/server';
import { pool } from '@/lib/db';

export async function GET() {
  try {
    const { rows } = await pool.query(
      'SELECT * FROM weather ORDER BY created_at DESC LIMIT 1'
    );
    return NextResponse.json(rows[0] ?? null);
  } catch (err) {
    console.error('[API /weather]', err);
    return NextResponse.json(null, { status: 500 });
  }
}
