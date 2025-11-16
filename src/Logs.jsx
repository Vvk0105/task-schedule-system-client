import React, { useEffect, useState } from "react";
import { getExecutionHistory } from "./api";

export default function Logs() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    getExecutionHistory().then((res) => setLogs(res.data));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Execution Logs</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Task</th>
            <th>Status</th>
            <th>Log</th>
            <th>Start Time</th>
          </tr>
        </thead>

        <tbody>
          {logs.map((l, i) => (
            <tr key={i}>
              <td>{l.task}</td>
              <td>{l.status}</td>
              <td>{l.log}</td>
              <td>{l.start_time}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
