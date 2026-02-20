import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/navbar";
import { mockCompanies } from "../data/mockApplications";

/**
 * MOCK STUDENT PROFILE
 * In production: fetched from auth context or user API
 */
const mockStudentProfile = {
  name: "Akshay Kumar",
  branch: "CSE",
  cgpa: 8.5,
  backlogs: 0,
};

const StudentDashboard = () => {
  const navigate = useNavigate();

  /**
   * LIVE FEED - PERSONALIZED ELIGIBLE COMPANIES
   * Filter companies based on student's eligibility:
   * - CGPA >= required CGPA
   * - Backlogs <= required backlogs
   * - Branch in allowed branches
   * - No clutter: only relevant opportunities
   */
  const eligibleCompanies = useMemo(() => {
    return mockCompanies.filter(
      (company) =>
        mockStudentProfile.cgpa >= company.cgpaRequired &&
        mockStudentProfile.backlogs <= company.backlogs &&
        company.branches.includes(mockStudentProfile.branch)
    );
  }, []);

  const handleApply = (companyName: string) => {
    alert(`Application submitted to ${companyName}!\nYou can track your status in "My Applications".`);
  };

  return (
    <>
      <Navbar />

      <div className="page">
        <h1>My Dashboard</h1>

        {/* Student Profile Card */}
        <div className="card">
          <h3>Welcome, {mockStudentProfile.name}!</h3>
          <div style={{ display: "flex", gap: 24, marginTop: 12, flexWrap: "wrap" }}>
            <div>
              <strong>Branch:</strong> {mockStudentProfile.branch}
            </div>
            <div>
              <strong>CGPA:</strong> {mockStudentProfile.cgpa}
            </div>
            <div>
              <strong>Backlogs:</strong> {mockStudentProfile.backlogs}
            </div>
          </div>
        </div>

        {/* Quick Action Buttons */}
        <div className="card">
          <h3>Quick Actions</h3>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <button
              onClick={() => navigate("/student/resume")}
              style={{ backgroundColor: "#4f46e5" }}
            >
              Create/Edit Resume
            </button>
            <button
              onClick={() => navigate("/student/applications")}
              style={{ backgroundColor: "#22c55e" }}
            >
              My Applications
            </button>
            <button onClick={() => navigate("/analytics")} style={{ backgroundColor: "#f59e0b" }}>
              Skill Analytics
            </button>
          </div>
        </div>

        {/* LIVE FEED - ELIGIBLE OPPORTUNITIES */}
        <div className="card">
          <h3>
            🎯 Eligible Opportunities{" "}
            <span style={{ color: "#666", fontSize: 14 }}>({eligibleCompanies.length} matches)</span>
          </h3>
          <p style={{ color: "#666", marginBottom: 16 }}>
            Only companies matching your CGPA, backlogs, and branch are shown below.
            <br />
            No clutter—just relevant opportunities for you.
          </p>

          {eligibleCompanies.length > 0 ? (
            <div style={{ display: "grid", gap: 16 }}>
              {eligibleCompanies.map((company) => (
                <div
                  key={company.id}
                  className="card"
                  style={{
                    backgroundColor: "#f0f9ff",
                    padding: 16,
                    border: "1px solid #bfdbfe",
                    cursor: "pointer",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.transform = "translateY(-2px)")
                  }
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
                    <div>
                      <h4 style={{ margin: "0 0 6px 0" }}>{company.name}</h4>
                      <div style={{ color: "#666", marginBottom: 8 }}>
                        <strong>{company.role}</strong>
                      </div>
                      <div style={{ fontSize: 14, color: "#555", lineHeight: 1.6 }}>
                        <div>📍 {company.location}</div>
                        <div>💼 {company.salary}</div>
                        <div>
                          🎓 Min CGPA: {company.cgpaRequired} | Max Backlogs: {company.backlogs}
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => handleApply(company.name)}
                      style={{
                        backgroundColor: "#4f46e5",
                        padding: "8px 16px",
                        whiteSpace: "nowrap",
                      }}
                    >
                      Apply Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div
              style={{
                padding: 24,
                backgroundColor: "#fee2e2",
                borderRadius: 6,
                color: "#b91c1c",
                textAlign: "center",
              }}
            >
              Currently, no companies match your eligibility criteria. Keep improving your CGPA! 📚
            </div>
          )}
        </div>

        {/* Skill Recommendations */}
        <div className="card">
          <h3>📈 Next Steps</h3>
          <ul style={{ color: "#555", lineHeight: 1.8 }}>
            <li>✓ Complete your resume with all projects and internships</li>
            <li>✓ Practice coding problems on competitive platforms</li>
            <li>✓ Improve communication and interview skills</li>
            <li>✓ Stay updated on upcoming drive dates</li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default StudentDashboard;