import Navbar from "../components/navbar";
import { useNavigate } from "react-router-dom";
import StatsCard from "../components/StatsCard";
import { mockStudents } from "../data/mockStudents";

const TpoDashboard = () => {
  const navigate = useNavigate();
  const totalStudents = mockStudents.length;
  const placedStudents = Math.floor(totalStudents * 0.55); // Mock: 55% placed
  const activeDrives = 6;

  return (
    <>
      <Navbar />

      <div className="page">
        <h1>TPO Admin Dashboard</h1>
        <p style={{ color: "#666", marginBottom: 24 }}>
          Manage placements, create drives, and schedule interviews
        </p>

        {/* Stats Overview */}
        <div style={{ display: "flex", gap: 16, marginBottom: 32, flexWrap: "wrap" }}>
          <StatsCard title="Total Students" value={totalStudents} />
          <StatsCard title="Active Drives" value={activeDrives} />
          <StatsCard title="Placed Students" value={placedStudents} />
          <StatsCard
            title="Placement Rate"
            value={`${Math.round((placedStudents / totalStudents) * 100)}%`}
          />
        </div>

        {/* Action Buttons */}
        <div className="card">
          <h3>Quick Actions</h3>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <button
              onClick={() => navigate("/tpo/create-drive")}
              style={{ backgroundColor: "#4f46e5" }}
            >
              + Create New Drive
            </button>
            <button
              onClick={() => alert("View all drives (mock)")}
              style={{ backgroundColor: "#22c55e" }}
            >
              View All Drives
            </button>
            <button
              onClick={() => alert("Generate report (mock)")}
              style={{ backgroundColor: "#f59e0b" }}
            >
              Generate Report
            </button>
          </div>
        </div>

        {/* Recent Drives */}
        <div className="card" style={{ marginTop: 24 }}>
          <h3>Recent Drives</h3>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ backgroundColor: "#f3f4f6", borderBottom: "2px solid #d1d5db" }}>
                <th style={{ padding: 12, textAlign: "left" }}>Company</th>
                <th style={{ padding: 12, textAlign: "left" }}>Role</th>
                <th style={{ padding: 12, textAlign: "left" }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {[
                { company: "Google", role: "SDE", status: "Active" },
                { company: "Microsoft", role: "PM", status: "Active" },
                { company: "Amazon", role: "SDE-II", status: "Completed" },
                { company: "Meta", role: "Engineer", status: "Completed" },
                { company: "Apple", role: "Hardware", status: "Active" },
                { company: "Adobe", role: "Developer", status: "Active" },
              ].map((drive, idx) => (
                <tr key={idx} style={{ borderBottom: "1px solid #e5e7eb" }}>
                  <td style={{ padding: 12 }}>{drive.company}</td>
                  <td style={{ padding: 12 }}>{drive.role}</td>
                  <td style={{ padding: 12 }}>
                    <span
                      style={{
                        display: "inline-block",
                        padding: "4px 8px",
                        borderRadius: 4,
                        backgroundColor: drive.status === "Active" ? "#dcfce7" : "#f3f4f6",
                        color: drive.status === "Active" ? "#166534" : "#6b7280",
                        fontSize: 12,
                        fontWeight: 500,
                      }}
                    >
                      {drive.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default TpoDashboard;