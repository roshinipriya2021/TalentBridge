import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login.tsx";
import Register from "./pages/register.tsx";
import Dashboard from "./pages/Dashboard.tsx";
import Projects from "./pages/Projects.tsx";
import CreateProject from "./pages/CreateProject.tsx";
import ProjectDetails from "./pages/ProjectDetails.tsx";
import ProtectedRoute from "./components/ProtectedRoutes.tsx";
import Chat from "./pages/Chat.tsx";
import Profile from "./pages/Profile.tsx";
import PublicProfile from "./pages/PublicProfile";
import Home from "./pages/Home.tsx";
import Payments from "./pages/Payments.tsx";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

<Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/projects"
          element={
            <ProtectedRoute>
              <Projects />
            </ProtectedRoute>
          }
        />

        <Route
          path="/create-project"
          element={
            <ProtectedRoute>
              <CreateProject />
            </ProtectedRoute>
          }
        />

        <Route
          path="/projects/:id"
          element={
            <ProtectedRoute>
              <ProjectDetails />
            </ProtectedRoute>
          }
        />
        <Route
  path="/profile/:id"
  element={
    <ProtectedRoute>
      <PublicProfile />
    </ProtectedRoute>
  }
/>
        <Route
  path="/chat"
  element={<Chat />}
/>
<Route
  path="/profile"
  element={<Profile />}
/>
<Route
  path="/payments"
  element={
    <ProtectedRoute>
      <Payments />
    </ProtectedRoute>
  }
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;