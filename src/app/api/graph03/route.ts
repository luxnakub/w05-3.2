// GET /api/graph03 : สัดส่วนรายได้รวม (total_gross) แยกตามทศวรรษที่เข้าฉาย
import { NextResponse } from 'next/server';
import { executeQuery } from '../../lib/db';

type Graph03Row = {
  decade: string;
  movie_count: number;
  sum_total_gross: string;
};

export async function GET() {
  try {
    const rows = await executeQuery<Graph03Row>(
      "SELECT CONCAT(FLOOR(YEAR(release_date) / 10) * 10, 's') AS decade, " +
        'COUNT(*) AS movie_count, SUM(total_gross) AS sum_total_gross ' +
        'FROM `topopening` ' +
        'GROUP BY decade ' +
        'ORDER BY decade;'
    );
    return NextResponse.json(rows);
  } catch (error) {
    return NextResponse.json({ message: 'Error fetching graph03' }, { status: 500 });
  }
}
