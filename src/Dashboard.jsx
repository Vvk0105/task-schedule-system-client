import React, { useEffect, useState } from "react";
import { getDashboardStats } from "./api";

export default function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    getDashboardStats().then((res) => setStats(res.data));
  }, []);

  if (!stats) return <div>Loading...</div>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Dashboard</h2>

      <div>Total Tasks: {stats.total_tasks}</div>
      <div>Total Executions: {stats.total_executions}</div>
      <div>Success Count: {stats.success_count}</div>
      <div>Failure Count: {stats.failure_count}</div>
      <div>Success Rate: {stats.success_rate.toFixed(2)}%</div>

      <h3>Upcoming Executions</h3>
      <ul>
        {stats.upcoming.map((u, i) => (
          <li key={i}>
            {u.task} → {u.next_run_at}
          </li>
        ))}
      </ul>
    </div>
  );
}
