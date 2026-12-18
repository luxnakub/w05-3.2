"use client";
// กราฟที่ 3 : กราฟโดนัทแสดงสัดส่วนรายได้รวมแยกตามทศวรรษ (ข้อมูลจาก /api/graph03)
import React, { useEffect, useState } from 'react';
import { Chart as ChartJS, ArcElement, Title, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Title, Tooltip, Legend);

type Graph03Item = { decade: string; movie_count: number; sum_total_gross: string };

const COLORS = [
  'rgba(255, 99, 132, 0.7)',
  'rgba(255, 159, 64, 0.7)',
  'rgba(255, 205, 86, 0.7)',
  'rgba(75, 192, 192, 0.7)',
  'rgba(54, 162, 235, 0.7)',
  'rgba(153, 102, 255, 0.7)',
  'rgba(201, 203, 207, 0.7)',
];

export const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { position: 'right' as const },
    title: { display: true, text: 'สัดส่วนรายได้รวม (Total Gross) แยกตามทศวรรษ' },
  },
};

export async function getData(): Promise<Graph03Item[]> {
  const res = await fetch('/api/graph03');
  if (!res.ok) {
    throw new Error('Failed to get data');
  }
  return res.json();
}

export function DoughnutChart01() {
  const [data, setData] = useState({
    labels: [] as string[],
    datasets: [
      {
        label: 'Total Gross',
        data: [] as number[],
        backgroundColor: COLORS,
        borderWidth: 1,
      },
    ],
  });

  useEffect(() => {
    async function fetchData() {
      const jsonData = await getData();
      console.log(jsonData);
      setData({
        labels: jsonData.map((item) => item.decade),
        datasets: [
          {
            label: 'Total Gross',
            data: jsonData.map((item) => Number(item.sum_total_gross)),
            backgroundColor: COLORS,
            borderWidth: 1,
          },
        ],
      });
    }
    fetchData();
  }, []);

  return <Doughnut data={data} options={options} />;
}
