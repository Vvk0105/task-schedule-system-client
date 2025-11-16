import React, { useEffect, useState } from "react";
import { getExecutionHistory } from "./api";

export default function Logs() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    getExecutionHistory().then((res) => setLogs(res.data));
  }, []);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
    <h2>Execution Logs</h2>

        <table
            style={{
            width: "100%",
            borderCollapse: "collapse",
            background: "#fff",
            borderRadius: "8px",
            overflow: "hidden",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            marginTop: "20px"
            }}
        >
            <thead style={{ background: "#6c63ff", color: "white" }}>
            <tr>
                <th style={{ padding: "12px" }}>Task</th>
                <th style={{ padding: "12px" }}>Status</th>
                <th style={{ padding: "12px" }}>Log</th>
                <th style={{ padding: "12px" }}>Timestamp</th>
            </tr>
            </thead>

            <tbody>
            {logs.map((l, index) => (
                <tr key={index} style={{ borderBottom: "1px solid #eee" }}>
                <td style={{ padding: "12px" }}>{l.task}</td>
                <td style={{ padding: "12px" }}>
                    <span
                    style={{
                        padding: "4px 8px",
                        borderRadius: "5px",
                        background:
                        l.status === "success"
                            ? "#55efc4"
                            : l.status === "failed"
                            ? "#ff7675"
                            : l.status === "manual"
                            ? "#74b9ff"
                            : "#fdcb6e",
                        color: "#000",
                        fontWeight: "bold"
                    }}
                    >
                    {l.status}
                    </span>
                </td>
                <td style={{ padding: "12px" }}>{l.log}</td>
                <td style={{ padding: "12px" }}>{l.start_time}</td>
                </tr>
            ))}
            </tbody>
        </table>
    </div>

  );
}
