/*
import { Pie, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
} from "chart.js";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
);

function AnalyticsCharts({ statusCounts, missingDocFrequency }) {
  // ----------------------------------------
  // STATUS → COLOR MAPPING (Bank-Grade)
  // ----------------------------------------
  const STATUS_COLORS = {
    "Ready for Appraisal": "#2ECC71", // green
    "Conditional Approval": "#F1C40F", // yellow
    "On Hold": "#E67E22", // orange
    Rejected: "#E74C3C", // red
  };

  // Pie chart data
  const pieLabels = Object.keys(statusCounts);
  const pieValues = Object.values(statusCounts);
  const pieColors = pieLabels.map((label) => STATUS_COLORS[label]);

  const pieData = {
    labels: pieLabels,
    datasets: [
      {
        data: pieValues,
        backgroundColor: pieColors,
        borderWidth: 1,
      },
    ],
  };

  const pieOptions = {
    responsive: true,
    plugins: {
      legend: { position: "bottom" },
    },
  };

  // ----------------------------------------
  // Missing Documents Bar Chart
  // ----------------------------------------
  const barLabels = Object.keys(missingDocFrequency);
  const barValues = Object.values(missingDocFrequency);

  const barData = {
    labels: barLabels,
    datasets: [
      {
        label: "Documents Missing",
        data: barValues,
        backgroundColor: "#3498DB", // blue bar
      },
    ],
  };

  const barOptions = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
    },
    scales: {
      x: {
        ticks: { autoSkip: false, maxRotation: 45, minRotation: 45 },
      },
      y: { beginAtZero: true },
    },
  };

  return (
    <div>

      <div className="card" style={{ marginBottom: "20px" }}>
        <h3>Status Distribution</h3>
        <Pie data={pieData} options={pieOptions} />
      </div>


      <div className="card" style={{ marginBottom: "20px" }}>
        <h3>Most Common Missing Documents</h3>
        <Bar data={barData} options={barOptions} />
      </div>
    </div>
  );
}

export default AnalyticsCharts;
*/

// frontend/src/components/AnalyticsCharts.jsx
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
      {/* PIE CHART */}
      <div className="card chart-card">
        <h3 className="chart-title">Status Distribution</h3>
        <Pie data={pieData} options={pieOptions} />
      </div>

      {/* BAR CHART */}
      <div className="card chart-card">
        <h3 className="chart-title">Most Common Missing Documents</h3>
        <Bar data={barData} options={barOptions} />
      </div>
    </div>
  );
}

export default AnalyticsCharts;
