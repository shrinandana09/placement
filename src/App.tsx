import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import TpoDashboard from "./pages/TpoDashboard";
import CreateDrive from "./pages/CreateDrive";
import StudentDashboard from "./pages/StudentDashboard";
import StudentApplications from "./pages/StudentApplications";
import ResumeWizard from "./pages/ResumeWizard";
import AlumniDashboard from "./pages/AlumniDashboard";
import SkillAnalytics from "./pages/SkillAnalytics";
import PlacementBot from "./pages/PlacementBot";

import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />

          <Route
            path="/tpo/dashboard"
            element={
              <ProtectedRoute role="TPO">
                <TpoDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/tpo/create-drive"
            element={
              <ProtectedRoute role="TPO">
                <CreateDrive />
              </ProtectedRoute>
            }
          />

          <Route
            path="/student/dashboard"
            element={
              <ProtectedRoute role="STUDENT">
                <StudentDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/student/applications"
            element={
              <ProtectedRoute role="STUDENT">
                <StudentApplications />
              </ProtectedRoute>
            }
          />

          <Route
            path="/student/resume"
            element={
              <ProtectedRoute role="STUDENT">
                <ResumeWizard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/alumni/dashboard"
            element={
              <ProtectedRoute role="ALUMNI">
                <AlumniDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/analytics"
            element={
              <ProtectedRoute>
                <SkillAnalytics />
              </ProtectedRoute>
            }
          />

          <Route
            path="/placementbot"
            element={
              <ProtectedRoute>
                <PlacementBot />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Login />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
