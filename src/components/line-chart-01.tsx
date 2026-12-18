"use client";
// กราฟที่ 1 : กราฟเส้นแสดงยอดรายได้รวมของภาพยนตร์แต่ละปี (ข้อมูลจาก /api/graph01)
import React, { useEffect, useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

type Graph01Item = { release_year: number; sum_total_gross: string };

export const options = {
  responsive: true,
  plugins: {
    legend: { position: 'top' as const },
    title: { display: true, text: 'ยอดรายได้รวม (Total Gross) แยกตามปีที่เข้าฉาย' },
  },
  scales: {
    y: { title: { display: true, text: 'Total Gross (USD)' } },
    x: { title: { display: true, text: 'ปีที่เข้าฉาย' } },
  },
};

export async function getData(): Promise<Graph01Item[]> {
  const res = await fetch('/api/graph01');
  if (!res.ok) {
    throw new Error('Failed to get data');
  }
  return res.json();
}

export function LineChart01() {
  const [data, setData] = useState({
    labels: [] as number[],
    datasets: [
      {
        label: 'Total Gross',
        data: [] as number[],
        borderColor: 'rgb(255, 99, 132)',
        backgroundColor: 'rgba(255, 99, 132, 0.2)',
        fill: true,
        tension: 0.3,
      },
    ],
  });

  useEffect(() => {
    async function fetchData() {
      const jsonData = await getData();
      console.log(jsonData);
      setData({
        labels: jsonData.map((item) => item.release_year),
        datasets: [
          {
            label: 'Total Gross',
            data: jsonData.map((item) => Number(item.sum_total_gross)),
            borderColor: 'rgb(255, 99, 132)',
            backgroundColor: 'rgba(255, 99, 132, 0.2)',
            fill: true,
            tension: 0.3,
          },
        ],
      });
    }
    fetchData();
  }, []);

  return <Line data={data} options={options} />;
}
