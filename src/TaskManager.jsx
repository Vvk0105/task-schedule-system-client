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
    <div style={{ padding: "20px" }}>
      <h2>Task Management</h2>

      <div style={{ marginBottom: "20px" }}>
        <input
          placeholder="Task name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          placeholder="Cron expression (e.g. */5 * * * *)"
          value={cron}
          onChange={(e) => setCron(e.target.value)}
        />
        <input
          placeholder="Depends on task ID"
          value={dependsOn}
          onChange={(e) => setDependsOn(e.target.value)}
        />

        <button onClick={handlePreview}>Preview Cron</button>
        <button onClick={handleCreate}>Create Task</button>

        {preview.length > 0 && (
          <div>
            <h4>Next 5 Run Times:</h4>
            <ul>
              {preview.map((p, index) => (
                <li key={index}>{p}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <h3>All Tasks</h3>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Cron</th>
            <th>Next Run</th>
            <th>Status</th>
            <th>Paused?</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {tasks.map((t) => (
            <tr key={t.id}>
              <td>{t.id}</td>
              <td>{t.name}</td>
              <td>{t.cron}</td>
              <td>{t.next_run_at}</td>
              <td>{t.status}</td>
              <td>{t.is_paused ? "Yes" : "No"}</td>
              <td>
                <button onClick={() => pauseTask(t.id).then(loadTasks)}>
                  Pause
                </button>
                <button onClick={() => resumeTask(t.id).then(loadTasks)}>
                  Resume
                </button>
                <button onClick={() => runNow(t.id).then(loadTasks)}>
                  Run Now
                </button>
                <button onClick={() => deleteTask(t.id).then(loadTasks)}>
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
