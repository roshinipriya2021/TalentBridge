import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/login.tsx";
import Register from "./pages/register.tsx";
import Dashboard from "./pages/dashboard.tsx";
import Projects from "./pages/projects.tsx";
import CreateProject from "./pages/createProject.tsx";
import ProjectDetails from "./pages/ProjectDetails.tsx";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/projects" element={<Projects />} />

        <Route
          path="/create-project"
          element={<CreateProject />}
        />
        <Route
  path="/projects/:id"
  element={<ProjectDetails />}
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;