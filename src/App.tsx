import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import StudentDashboard from "./pages/StudentDashboard";
import TpoDashboard from "./pages/TpoDashboard";
import AlumniDashboard from "./pages/AlumniDashboard";
import PlacementBot from "./pages/PlacementBot";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Auth Pages */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Student */}
          <Route
            path="/student/dashboard"
            element={
              <ProtectedRoute role="STUDENT">
                <StudentDashboard />
              </ProtectedRoute>
            }
          />

          {/* TPO */}
          <Route
            path="/tpo/dashboard"
            element={
              <ProtectedRoute role="TPO">
                <TpoDashboard />
              </ProtectedRoute>
            }
          />

          {/* Alumni */}
          <Route
            path="/alumni/dashboard"
            element={
              <ProtectedRoute role="ALUMNI">
                <AlumniDashboard />
              </ProtectedRoute>
            }
          />

          {/* PlacementBot */}
          <Route path="/placementbot" element={<PlacementBot />} />

          {/* Default */}
          <Route path="*" element={<Login />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;