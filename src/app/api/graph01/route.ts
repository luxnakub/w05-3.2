// GET /api/graph01 : ยอดรายได้รวม (total_gross) ของภาพยนตร์ แยกตามปีที่เข้าฉาย
import { NextResponse } from 'next/server';
import { executeQuery } from '../../lib/db';

type Graph01Row = {
  release_year: number;
  sum_total_gross: string;
};

export async function GET() {
  try {
    const rows = await executeQuery<Graph01Row>(
      'SELECT YEAR(release_date) AS release_year, SUM(total_gross) AS sum_total_gross ' +
        'FROM `topopening` ' +
        'GROUP BY YEAR(release_date) ' +
        'ORDER BY YEAR(release_date);'
    );
    return NextResponse.json(rows);
  } catch (error) {
    return NextResponse.json({ message: 'Error fetching graph01' }, { status: 500 });
  }
}
