"use client";
// กราฟที่ 2 : กราฟแท่งแสดงจำนวนภาพยนตร์ที่เข้าฉายในแต่ละเดือน (ข้อมูลจาก /api/graph02)
import React, { useEffect, useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

type Graph02Item = { release_month: number; movie_count: number; avg_opening: string };

const MONTHS = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];

export const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { position: 'top' as const },
    title: { display: true, text: 'จำนวนภาพยนตร์ที่เข้าฉาย แยกตามเดือน' },
  },
  scales: {
    y: { beginAtZero: true, title: { display: true, text: 'จำนวนเรื่อง' } },
    x: { title: { display: true, text: 'เดือนที่เข้าฉาย' } },
  },
};

export async function getData(): Promise<Graph02Item[]> {
  const res = await fetch('/api/graph02');
  if (!res.ok) {
    throw new Error('Failed to get data');
  }
  return res.json();
}

export function BarChart01() {
  const [data, setData] = useState({
    labels: [] as string[],
    datasets: [
      {
        label: 'จำนวนภาพยนตร์',
        data: [] as number[],
        backgroundColor: 'rgba(53, 162, 235, 0.6)',
        borderColor: 'rgb(53, 162, 235)',
        borderWidth: 1,
      },
    ],
  });

  useEffect(() => {
    async function fetchData() {
      const jsonData = await getData();
      console.log(jsonData);
      setData({
        labels: jsonData.map((item) => MONTHS[item.release_month - 1]),
        datasets: [
          {
            label: 'จำนวนภาพยนตร์',
            data: jsonData.map((item) => Number(item.movie_count)),
            backgroundColor: 'rgba(53, 162, 235, 0.6)',
            borderColor: 'rgb(53, 162, 235)',
            borderWidth: 1,
          },
        ],
      });
    }
    fetchData();
  }, []);

  return <Bar data={data} options={options} />;
}
