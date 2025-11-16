import React from "react";
import TaskManager from "./TaskManager";
import Dashboard from "./Dashboard";
import Logs from "./Logs";

function App() {
  return (
    <div>
      <h1>Task Scheduler System</h1>
      <TaskManager />
      <Dashboard />
      <Logs />
    </div>
  );
}

export default App;
