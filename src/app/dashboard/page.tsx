import { LineChart01 } from "@/components/line-chart-01";
import { BarChart01 } from "@/components/bar-chart-01";
import { DoughnutChart01 } from "@/components/doughnut-chart-01";

export default function Dashboard() {
  return (
    <main className="min-h-screen bg-zinc-100 p-6 text-zinc-800">
      <h1 className="mb-6 text-center text-2xl font-bold">
        Dashboard ภาพยนตร์ที่มียอดเปิดตัวสูงสุด (topopening)
      </h1>
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-2">
        <section className="rounded-xl bg-white p-4 shadow lg:col-span-2">
          <LineChart01 />
        </section>
        <section className="h-96 rounded-xl bg-white p-4 shadow">
          <BarChart01 />
        </section>
        <section className="h-96 rounded-xl bg-white p-4 shadow">
          <DoughnutChart01 />
        </section>
      </div>
    </main>
  );
}
