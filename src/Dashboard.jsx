import React, { useEffect, useState } from "react";
import { getDashboardStats } from "./api";

export default function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    getDashboardStats().then((res) => setStats(res.data));
  }, []);

  if (!stats) return <div>Loading...</div>;

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
        <div
            style={{
            background: "#fff",
            padding: "20px",
            borderRadius: "8px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            maxWidth: "600px",
            marginBottom: "30px"
            }}
        >
            <h2 style={{ marginBottom: "15px" }}>Dashboard</h2>

            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <div><strong>Total Tasks: </strong>{stats.total_tasks}</div>
            <div><strong>Total Executions: </strong>{stats.total_executions}</div>
            <div><strong>Success Count: </strong>{stats.success_count}</div>
            <div><strong>Failure Count: </strong>{stats.failure_count}</div>
            <div><strong>Success Rate: </strong>{stats.success_rate.toFixed(2)}%</div>
            </div>

            <h3 style={{ marginTop: "20px" }}>Upcoming Executions</h3>

            <ul>
            {stats.upcoming.map((u, i) => (
                <li key={i}>
                <strong>{u.task}</strong> → {u.next_run_at}
                </li>
            ))}
            </ul>
        </div>
    </div>

  );
}
