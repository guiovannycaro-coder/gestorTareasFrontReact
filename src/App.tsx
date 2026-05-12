import { Routes, Route } from "react-router-dom";

import Dashboard from "./components/DashboardComponent";
import Project from "./components/ProjectComponent";
import Task from "./components/TaskComponent";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />}>
        <Route path="projects" element={<Project />} />
        <Route path="tasks" element={<Task />} />
      </Route>
    </Routes>
  );
}

export default App;
