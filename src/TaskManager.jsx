import React, { useEffect, useState } from "react";
import {
  getTasks,
  createTask,
  deleteTask,
  pauseTask,
  resumeTask,
  runNow,
  cronPreview,
} from "./api";

export default function TaskManager() {
  const [tasks, setTasks] = useState([]);
  const [name, setName] = useState("");
  const [cron, setCron] = useState("");
  const [dependsOn, setDependsOn] = useState("");
  const [preview, setPreview] = useState([]);

  const loadTasks = () => {
    getTasks().then((res) => setTasks(res.data));
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleCreate = () => {
    createTask({
      name,
      cron_expression: cron,
      depends_on: dependsOn,
    }).then(() => {
      loadTasks();
      setName("");
      setCron("");
      setDependsOn("");
      setPreview([]);
    });
  };

  const handlePreview = () => {
    cronPreview({ cron_expression: cron }).then((res) =>
      setPreview(res.data.next_runs)
    );
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
    <h2 style={{ marginBottom: "20px" }}>Task Management</h2>

    <div
        style={{
        background: "#fff",
        padding: "20px",
        borderRadius: "8px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        marginBottom: "30px",
        maxWidth: "600px"
        }}
    >
        <h3 style={{ marginBottom: "15px" }}>Create Task</h3>

        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <input
            placeholder="Task name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{
            padding: "10px",
            borderRadius: "5px",
            border: "1px solid #ccc"
            }}
        />

        <input
            placeholder="Cron expression (e.g. */5 * * * *)"
            value={cron}
            onChange={(e) => setCron(e.target.value)}
            style={{
            padding: "10px",
            borderRadius: "5px",
            border: "1px solid #ccc"
            }}
        />

        <input
            placeholder="Depends on task ID (optional)"
            value={dependsOn}
            onChange={(e) => setDependsOn(e.target.value)}
            style={{
            padding: "10px",
            borderRadius: "5px",
            border: "1px solid #ccc"
            }}
        />

        <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
            <button
            onClick={handlePreview}
            style={{
                padding: "10px 15px",
                background: "#6c63ff",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer"
            }}
            >
            Preview Cron
            </button>

            <button
            onClick={handleCreate}
            style={{
                padding: "10px 15px",
                background: "#00b894",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer"
            }}
            >
            Create Task
            </button>
        </div>
        </div>

        {preview.length > 0 && (
        <div style={{ marginTop: "20px" }}>
            <h4>Next 5 Run Times:</h4>
            <ul>
            {preview.map((p, index) => (
                <li key={index}>{p}</li>
            ))}
            </ul>
        </div>
        )}
    </div>

    <h3 style={{ marginBottom: "10px" }}>All Tasks</h3>

    <table
        style={{
        width: "100%",
        borderCollapse: "collapse",
        background: "#fff",
        borderRadius: "8px",
        overflow: "hidden",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
        }}
    >
        <thead style={{ background: "#6c63ff", color: "white" }}>
        <tr>
            <th style={{ padding: "12px" }}>ID</th>
            <th style={{ padding: "12px" }}>Name</th>
            <th style={{ padding: "12px" }}>Cron</th>
            <th style={{ padding: "12px" }}>Next Run</th>
            <th style={{ padding: "12px" }}>Status</th>
            <th style={{ padding: "12px" }}>Paused?</th>
            <th style={{ padding: "12px" }}>Actions</th>
        </tr>
        </thead>

        <tbody>
        {tasks.map((t) => (
            <tr key={t.id} style={{ borderBottom: "1px solid #eee" }}>
            <td style={{ padding: "12px" }}>{t.id}</td>
            <td style={{ padding: "12px" }}>{t.name}</td>
            <td style={{ padding: "12px" }}>{t.cron}</td>
            <td style={{ padding: "12px" }}>{t.next_run_at}</td>
            <td style={{ padding: "12px" }}>{t.last_status}</td>
            <td style={{ padding: "12px" }}>{t.is_paused ? "Yes" : "No"}</td>
            <td style={{ padding: "12px" }}>
                <button
                onClick={() => pauseTask(t.id).then(loadTasks)}
                style={{
                    padding: "5px 8px",
                    marginRight: "5px",
                    background: "#fdcb6e",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer"
                }}
                >
                Pause
                </button>

                <button
                onClick={() => resumeTask(t.id).then(loadTasks)}
                style={{
                    padding: "5px 8px",
                    marginRight: "5px",
                    background: "#74b9ff",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer"
                }}
                >
                Resume
                </button>

                <button
                onClick={() => runNow(t.id).then(loadTasks)}
                style={{
                    padding: "5px 8px",
                    marginRight: "5px",
                    background: "#55efc4",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer"
                }}
                >
                Run Now
                </button>

                <button
                onClick={() => deleteTask(t.id).then(loadTasks)}
                style={{
                    padding: "5px 8px",
                    background: "#ff7675",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer"
                }}
                >
                Delete
                </button>
            </td>
            </tr>
        ))}
        </tbody>
    </table>
    </div>
  );
}
