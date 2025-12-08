import { useEffect, useState } from "react";
import { fetchAnalytics } from "../api";
import AnalyticsCharts from "./AnalyticsCharts";

function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sortType, setSortType] = useState("status");

  useEffect(() => {
    async function load() {
      try {
        const res = await fetchAnalytics();
        setData(res);
      } catch (err) {
        console.error(err);
        alert("Error loading analytics");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) return <p>Loading dashboard...</p>;
  if (!data) return <p>No data yet.</p>;

  const { totalApplications, statusCounts, applications } = data;

  // Sorting Logic
  const STATUS_PRIORITY = {
    "Ready for Appraisal": 1,
    "Conditional Approval": 2,
    "On Hold": 3,
    Rejected: 4,
  };

  let sortedApps = [...applications];

  if (sortType === "status") {
    sortedApps.sort(
      (a, b) =>
        STATUS_PRIORITY[a.result.status] - STATUS_PRIORITY[b.result.status]
    );
  } else if (sortType === "score_desc") {
    sortedApps.sort(
      (a, b) => b.result.readinessScore - a.result.readinessScore
    );
  } else if (sortType === "score_asc") {
    sortedApps.sort(
      (a, b) => a.result.readinessScore - b.result.readinessScore
    );
  } else if (sortType === "newest") {
    sortedApps.sort((a, b) => b.timestamp - a.timestamp);
  } else if (sortType === "oldest") {
    sortedApps.sort((a, b) => a.timestamp - b.timestamp);
  }

  function rowColor(status) {
    if (status === "Ready for Appraisal") return "#d4edda";
    if (status === "Conditional Approval") return "#fff3cd";
    if (status === "On Hold") return "#d1ecf1";
    if (status === "Rejected") return "#f8d7da";
    return "white";
  }

  return (
    <div className="dashboard">
      <div className="card kpi-row">
        <div>
          <h3>Total Applications</h3>
          <p>{totalApplications}</p>
        </div>

        <div>
          <h3>Status Breakdown</h3>
          <ul>
            {Object.entries(statusCounts).map(([status, count]) => (
              <li key={status}>
                {status}: {count}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <AnalyticsCharts
        statusCounts={statusCounts}
        missingDocFrequency={data.missingDocFrequency}
      />

      <div className="card">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            marginBottom: "15px",
            paddingRight: "10px",
          }}
        >
          <h3 style={{ margin: 0 }}>Applications</h3>

          <select
            value={sortType}
            onChange={(e) => setSortType(e.target.value)}
            style={{
              padding: "8px",
              fontSize: "14px",
              borderRadius: "6px",
              border: "1px solid #ccc",
              minWidth: "260px",
              cursor: "pointer",
              marginLeft: "auto",
            }}
          >
            <option value="status">Status Priority (Recommended)</option>
            <option value="score_desc">Readiness Score – High → Low</option>
            <option value="score_asc">Readiness Score – Low → High</option>
            <option value="newest">Newest Applications First</option>
            <option value="oldest">Oldest Applications First</option>
          </select>
        </div>

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Industry</th>
              <th>Category</th>
              <th>Loan Amount</th>
              <th>Status</th>
              <th>Score</th>
              <th>Submitted</th>
            </tr>
          </thead>

          <tbody>
            {sortedApps.map((a, idx) => (
              <tr
                key={idx}
                style={{ backgroundColor: rowColor(a.result.status) }}
              >
                <td>{a.applicantId}</td>
                <td>{a.industry}</td>
                <td>{a.smeCategory}</td>
                <td>{a.loanAmount}</td>
                <td>
                  <b>{a.result.status}</b>
                </td>
                <td>{a.result.readinessScore}</td>
                <td>{new Date(a.timestamp).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Dashboard;
