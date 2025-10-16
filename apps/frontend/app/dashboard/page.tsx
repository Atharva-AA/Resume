'use client';
import { useEffect, useState } from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, PointElement, LineElement } from 'chart.js';
import { Doughnut, Line, Bar } from 'react-chartjs-2';
import axios from 'axios';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, PointElement, LineElement);

export default function Dashboard() {
  const [summary, setSummary] = useState<any>(null);

  useEffect(() => {
    // demo data until backend endpoints wired
    setSummary({
      expensesByCategory: {
        labels: ['Rent', 'Food', 'Transport', 'Phone', 'Other'],
        values: [9000, 4500, 1200, 500, 800],
      },
      incomeTrend: {
        labels: ['Apr', 'May', 'Jun', 'Jul', 'Aug'],
        values: [40000, 28000, 50000, 30000, 45000],
      },
    });
  }, []);

  if (!summary) return <div className="p-8">Loading...</div>;

  const doughnutData = {
    labels: summary.expensesByCategory.labels,
    datasets: [{
      data: summary.expensesByCategory.values,
      backgroundColor: ['#22D3EE', '#8B5CF6', '#F59E0B', '#10B981', '#F43F5E'],
    }],
  };

  const lineData = {
    labels: summary.incomeTrend.labels,
    datasets: [{
      label: 'Monthly Income',
      data: summary.incomeTrend.values,
      borderColor: '#22D3EE',
    }],
  };

  const barData = {
    labels: ['Savings Goal'],
    datasets: [{ label: 'Progress', data: [60], backgroundColor: '#10B981' }],
  };

  return (
    <main className="min-h-screen max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-3xl md:text-5xl font-semibold">Your Dashboard</h1>
      <div className="mt-8 grid md:grid-cols-2 gap-8">
        <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
          <h3 className="mb-4 text-xl">Expenses by Category</h3>
          <Doughnut data={doughnutData} />
        </div>
        <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
          <h3 className="mb-4 text-xl">Income Trend</h3>
          <Line data={lineData} />
        </div>
        <div className="p-6 rounded-2xl bg-white/5 border border-white/10 md:col-span-2">
          <h3 className="mb-4 text-xl">Savings Goal</h3>
          <Bar data={barData} options={{ indexAxis: 'y', scales: { x: { max: 100 } } }} />
        </div>
      </div>
    </main>
  );
}
