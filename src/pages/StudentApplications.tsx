import Navbar from "../components/navbar";
import { mockApplications } from "../data/mockApplications";

/**
 * APPLICATION TRACKER
 * Status indicators for student applications:
 * - Applied: Initial submission
 * - Aptitude: Aptitude test scheduled/ongoing
 * - Cleared: Passed aptitude, moved to next round
 * - Interview: Interview scheduled/ongoing
 * - Selected: Offer received
 * - Rejected: Application unsuccessful
 */

const statusColors: Record<string, { bg: string; color: string; icon: string }> = {
  Applied: { bg: "#eef2ff", color: "#4f46e5", icon: "📝" },
  Aptitude: { bg: "#fef3c7", color: "#b45309", icon: "📊" },
  Cleared: { bg: "#dcfce7", color: "#16a34a", icon: "✅" },
  Interview: { bg: "#f3e8ff", color: "#a21caf", icon: "🎤" },
  Selected: { bg: "#d1fae5", color: "#059669", icon: "🎉" },
  Rejected: { bg: "#fee2e2", color: "#b91c1c", icon: "❌" },
};

const StudentApplications = () => {
  const getStatusStyle = (status: string) => statusColors[status] || statusColors.Applied;

  const getNextAction = (status: string) => {
    const actions: Record<string, string> = {
      Applied: "Waiting for aptitude test date",
      Aptitude: "Complete aptitude test before deadline",
      Cleared: "Interview scheduled, check email for details",
      Interview: "Thank you for interviewing! Decision coming soon",
      Selected: "Congratulations! Check offer letter",
      Rejected: "Apply to other companies",
    };
    return actions[status] || "—";
  };

  return (
    <>
      <Navbar />

      <div className="page">
        <h1>My Applications</h1>
        <p style={{ color: "#666", marginBottom: 24 }}>
          Track the status of all your applications and next steps
        </p>

        {mockApplications.length > 0 ? (
          <div style={{ display: "grid", gap: 16 }}>
            {mockApplications.map((app) => {
              const statusStyle = getStatusStyle(app.status);
              return (
                <div key={app.id} className="card" style={{ borderLeft: `4px solid ${statusStyle.color}` }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "start",
                      marginBottom: 12,
                    }}
                  >
                    <div>
                      <h3 style={{ margin: "0 0 4px 0" }}>{app.companyName}</h3>
                      <div style={{ color: "#666", marginBottom: 8 }}>
                        <strong>{app.role}</strong> • {app.salary}
                      </div>
                      <div style={{ fontSize: 13, color: "#999" }}>
                        Applied: {new Date(app.appliedDate).toLocaleDateString()}
                      </div>
                    </div>

                    {/* STATUS BADGE */}
                    <div
                      style={{
                        backgroundColor: statusStyle.bg,
                        color: statusStyle.color,
                        padding: "8px 12px",
                        borderRadius: 8,
                        fontWeight: 600,
                        textAlign: "center",
                        whiteSpace: "nowrap",
                      }}
                    >
                      <div style={{ fontSize: 20, marginBottom: 4 }}>{statusStyle.icon}</div>
                      {app.status}
                    </div>
                  </div>

                  {/* TIMELINE / STATUS STEPS */}
                  <div
                    style={{
                      display: "flex",
                      gap: 0,
                      marginTop: 12,
                      fontSize: 12,
                      backgroundColor: "#f9fafb",
                      padding: 12,
                      borderRadius: 6,
                    }}
                  >
                    {["Applied", "Aptitude", "Cleared", "Interview", "Selected"].map(
                      (step, idx, arr) => {
                        const isCompleted =
                          ["Applied", "Aptitude", "Cleared", "Interview", "Selected"].indexOf(
                            app.status
                          ) >= idx;
                        const isActive = step === app.status;

                        return (
                          <div
                            key={step}
                            style={{
                              flex: 1,
                              textAlign: "center",
                              position: "relative",
                            }}
                          >
                            <div
                              style={{
                                width: 24,
                                height: 24,
                                margin: "0 auto 6px",
                                backgroundColor: isCompleted ? "#16a34a" : "#d1d5db",
                                color: "white",
                                borderRadius: "50%",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontWeight: 600,
                              }}
                            >
                              {isCompleted ? "✓" : idx + 1}
                            </div>
                            <div
                              style={{
                                color: isActive ? "#4f46e5" : "#666",
                                fontWeight: isActive ? 600 : 400,
                              }}
                            >
                              {step}
                            </div>
                            {idx < arr.length - 1 && (
                              <div
                                style={{
                                  position: "absolute",
                                  right: -8,
                                  top: 12,
                                  width: 16,
                                  height: 2,
                                  backgroundColor: isCompleted ? "#16a34a" : "#d1d5db",
                                }}
                              />
                            )}
                          </div>
                        );
                      }
                    )}
                  </div>

                  {/* NEXT ACTION */}
                  <div style={{ marginTop: 12, paddingTop: 12, borderTop: "1px solid #e5e7eb" }}>
                    <div style={{ color: "#666", fontSize: 13 }}>
                      <strong>📌 Next Step:</strong> {getNextAction(app.status)}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="card" style={{ textAlign: "center", padding: 32 }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>📋</div>
            <strong style={{ fontSize: 16 }}>No applications yet</strong>
            <p style={{ color: "#666", marginTop: 8 }}>
              Check out eligible drives on your dashboard and apply now!
            </p>
          </div>
        )}

        {/* Statistics */}
        {mockApplications.length > 0 && (
          <div className="card" style={{ marginTop: 24 }}>
            <h3>Application Statistics</h3>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              {Object.entries(statusColors).map(([status, style]) => {
                const count = mockApplications.filter((a) => a.status === status).length;
                return (
                  <div
                    key={status}
                    style={{
                      flex: 1,
                      minWidth: 100,
                      backgroundColor: style.bg,
                      padding: 12,
                      borderRadius: 6,
                      textAlign: "center",
                    }}
                  >
                    <div style={{ fontSize: 18, fontWeight: 700, color: style.color }}>
                      {count}
                    </div>
                    <div style={{ color: style.color, fontSize: 12 }}>{status}</div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default StudentApplications;
