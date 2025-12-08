import React from "react";
import { Pie, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

function AnalyticsCharts({ statusCounts, missingDocFrequency }) {
  const pieData = {
    labels: Object.keys(statusCounts),
    datasets: [
      {
        data: Object.values(statusCounts),
        backgroundColor: [
          "#22c55e", // Ready for Appraisal
          "#facc15", // Conditional Approval
          "#fb923c", // On Hold
          "#ef4444", // Rejected
        ],
        borderWidth: 1,
      },
    ],
  };

  const barData = {
    labels: Object.keys(missingDocFrequency),
    datasets: [
      {
        label: "Missing Frequency",
        data: Object.values(missingDocFrequency),
        backgroundColor: "#3b82f6",
        borderRadius: 6,
      },
    ],
  };

  const pieOptions = {
    plugins: { legend: { position: "bottom" } },
    maintainAspectRatio: false,
  };

  const barOptions = {
    plugins: { legend: { display: false } },
    maintainAspectRatio: false,
    scales: {
      x: { ticks: { font: { size: 12 } } },
      y: { ticks: { stepSize: 1, font: { size: 12 } } },
    },
  };

  return (
    <div className="charts-row">
      <div className="card chart-card">
        <h3 className="chart-title">Status Distribution</h3>
        <Pie data={pieData} options={pieOptions} />
      </div>

      <div className="card chart-card">
        <h3 className="chart-title">Most Common Missing Documents</h3>
        <Bar data={barData} options={barOptions} />
      </div>
    </div>
  );
}

export default AnalyticsCharts;
