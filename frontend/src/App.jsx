import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import AddProject from "./pages/AddProject";
import ProjectDetails from "./pages/ProjectDetails";
import EditProject from "./pages/EditProject";
import Activities from "./pages/Activities";
import Reports from "./pages/Reports";
import Users from "./pages/Users";

import DashboardLayout from "./layouts/DashboardLayout";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Login Page */}
        <Route path="/login" element={<Login />} />

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={
            <DashboardLayout>
              <Dashboard />
            </DashboardLayout>
          }
        />

        {/* Projects */}
        <Route
          path="/projects"
          element={
            <DashboardLayout>
              <Projects />
            </DashboardLayout>
          }
        />

        <Route
          path="/add-project"
          element={
            <DashboardLayout>
              <AddProject />
            </DashboardLayout>
          }
        />

        <Route
          path="/projects/:id"
          element={
            <DashboardLayout>
              <ProjectDetails />
            </DashboardLayout>
          }
        />

        <Route
          path="/edit-project/:id"
          element={
            <DashboardLayout>
              <EditProject />
            </DashboardLayout>
          }
        />

        {/* Activities */}
        <Route
          path="/activities"
          element={
            <DashboardLayout>
              <Activities />
            </DashboardLayout>
          }
        />

        {/* Reports */}
        <Route
          path="/reports"
          element={
            <DashboardLayout>
              <Reports />
            </DashboardLayout>
          }
        />

        {/* Users */}
        <Route
          path="/users"
          element={
            <DashboardLayout>
              <Users />
            </DashboardLayout>
          }
        />
      
        {/* Default Page */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Unknown Page */}
        <Route path="*" element={<Navigate to="/login" replace />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;