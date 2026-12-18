// GET /api/graph02 : จำนวนภาพยนตร์และรายได้เปิดตัวเฉลี่ย แยกตามเดือนที่เข้าฉาย
import { NextResponse } from 'next/server';
import { executeQuery } from '../../lib/db';

type Graph02Row = {
  release_month: number;
  movie_count: number;
  avg_opening: string;
};

export async function GET() {
  try {
    const rows = await executeQuery<Graph02Row>(
      'SELECT MONTH(release_date) AS release_month, COUNT(*) AS movie_count, ' +
        'ROUND(AVG(opening)) AS avg_opening ' +
        'FROM `topopening` ' +
        'GROUP BY MONTH(release_date) ' +
        'ORDER BY MONTH(release_date);'
    );
    return NextResponse.json(rows);
  } catch (error) {
    return NextResponse.json({ message: 'Error fetching graph02' }, { status: 500 });
  }
}
