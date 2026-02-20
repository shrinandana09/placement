import { useMemo, useState } from "react";
import Navbar from "../components/navbar";

/**
 * MARKET INTELLIGENCE & ANALYTICS MODULE
 * Skill Gap Analysis
 *
 * CONCEPT:
 * Compare student's current skills with market trends
 * (skills of placed students for target role)
 *
 * IN PRODUCTION:
 * - Backend would aggregate anonymized placement data
 * - ML model could predict skill importance by role
 * - Real-time market data from job postings API (LinkedIn, Indeed)
 * - Personalized recommendations based on student's learning pace
 */

interface SkillRequirement {
  skill: string;
  percentPlaced: number; // % of placed students with this skill
  description: string;
  resourceType: "Course" | "Project" | "Practice";
  estimatedHours: number;
}

interface RoleMarketData {
  role: string;
  placedStudentsCount: number;
  topSkills: SkillRequirement[];
  avgCGPA: number;
  placementRate: number;
}

interface StudentProfile {
  name: string;
  currentGPA: number;
  targetRole: string;
  currentSkills: string[];
  yearsOfExperience: number;
}

const SkillAnalytics = () => {
  const [selectedRole, setSelectedRole] = useState("Data Analyst");

  // Mock student profile
  const studentProfile: StudentProfile = {
    name: "Akshay Kumar",
    currentGPA: 8.5,
    targetRole: selectedRole,
    currentSkills: ["Excel", "Python", "SQL", "Tableau"],
    yearsOfExperience: 0,
  };

  /**
   * MARKET DATA: Mock aggregated data from placed students
   * In production, this would come from:
   * - GET /api/market/role-analytics/{role}
   * - Real placement database analysis
   * - Job posting aggregation from sources
   */
  const marketDataByRole: Record<string, RoleMarketData> = {
    "Data Analyst": {
      role: "Data Analyst",
      placedStudentsCount: 24,
      avgCGPA: 7.8,
      placementRate: 85,
      topSkills: [
        {
          skill: "Excel",
          percentPlaced: 100,
          description: "Advanced pivot tables, VLOOKUP, data cleaning",
          resourceType: "Course",
          estimatedHours: 20,
        },
        {
          skill: "Python",
          percentPlaced: 95,
          description: "Pandas, NumPy, data manipulation libraries",
          resourceType: "Course",
          estimatedHours: 40,
        },
        {
          skill: "SQL",
          percentPlaced: 92,
          description: "Complex queries, optimization, stored procedures",
          resourceType: "Course",
          estimatedHours: 35,
        },
        {
          skill: "PowerBI",
          percentPlaced: 78,
          description: "DAX, data model design, dashboard creation",
          resourceType: "Course",
          estimatedHours: 30,
        },
        {
          skill: "Tableau",
          percentPlaced: 68,
          description: "Interactive dashboards, data storytelling",
          resourceType: "Course",
          estimatedHours: 25,
        },
        {
          skill: "Statistics",
          percentPlaced: 72,
          description: "Hypothesis testing, A/B testing, distributions",
          resourceType: "Course",
          estimatedHours: 40,
        },
      ],
    },
    "Software Engineer": {
      role: "Software Engineer",
      placedStudentsCount: 18,
      avgCGPA: 8.2,
      placementRate: 90,
      topSkills: [
        {
          skill: "JavaScript",
          percentPlaced: 100,
          description: "ES6+, async/await, DOM manipulation",
          resourceType: "Course",
          estimatedHours: 50,
        },
        {
          skill: "React",
          percentPlaced: 89,
          description: "Hooks, state management, performance optimization",
          resourceType: "Course",
          estimatedHours: 40,
        },
        {
          skill: "System Design",
          percentPlaced: 83,
          description: "Scalability, databases, API design",
          resourceType: "Course",
          estimatedHours: 60,
        },
        {
          skill: "GitHub",
          percentPlaced: 94,
          description: "Version control, CI/CD, collaboration",
          resourceType: "Practice",
          estimatedHours: 15,
        },
        {
          skill: "Cloud Platforms",
          percentPlaced: 72,
          description: "AWS, GCP, or Azure fundamentals",
          resourceType: "Course",
          estimatedHours: 35,
        },
        {
          skill: "Testing",
          percentPlaced: 78,
          description: "Unit testing, integration testing, TDD",
          resourceType: "Project",
          estimatedHours: 30,
        },
      ],
    },
    "Product Manager": {
      role: "Product Manager",
      placedStudentsCount: 8,
      avgCGPA: 8.0,
      placementRate: 75,
      topSkills: [
        {
          skill: "Analytics",
          percentPlaced: 100,
          description: "User behavior analysis, metrics, dashboards",
          resourceType: "Course",
          estimatedHours: 25,
        },
        {
          skill: "Communication",
          percentPlaced: 100,
          description: "Stakeholder management, documentation",
          resourceType: "Practice",
          estimatedHours: 50,
        },
        {
          skill: "Business Acumen",
          percentPlaced: 88,
          description: "Market analysis, competitive research, strategy",
          resourceType: "Course",
          estimatedHours: 30,
        },
        {
          skill: "Wireframing",
          percentPlaced: 75,
          description: "Figma, user flow design, prototyping",
          resourceType: "Course",
          estimatedHours: 20,
        },
        {
          skill: "SQL",
          percentPlaced: 63,
          description: "Data queries for analysis and reporting",
          resourceType: "Course",
          estimatedHours: 30,
        },
      ],
    },
  };

  const marketData = marketDataByRole[selectedRole];

  /**
   * SKILL GAP ANALYSIS LOGIC
   * Compare student skills with market data
   * Identify missing and present skills
   */
  const gapAnalysis = useMemo(() => {
    const missingSkills = marketData.topSkills.filter(
      (skill) => !studentProfile.currentSkills.includes(skill.skill)
    );

    const presentSkills = marketData.topSkills.filter((skill) =>
      studentProfile.currentSkills.includes(skill.skill)
    );

    const gapScore = Math.round(
      ((presentSkills.length / marketData.topSkills.length) * 100)
    );

    return {
      missingSkills,
      presentSkills,
      gapScore,
      readinessPercentage: gapScore,
    };
  }, [selectedRole, marketData.topSkills]);

  return (
    <>
      <Navbar />

      <div className="page">
        <h1>📊 Market Intelligence & Skill Analytics</h1>

        {/* STUDENT PROFILE CARD */}
        <div className="card" style={{ backgroundColor: "#f0f9ff", borderLeft: "4px solid #0284c7" }}>
          <h3>Your Profile</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 12 }}>
            <div>
              <div style={{ color: "#666", fontSize: 12 }}>Name</div>
              <div style={{ fontSize: 16, fontWeight: 600 }}>{studentProfile.name}</div>
            </div>
            <div>
              <div style={{ color: "#666", fontSize: 12 }}>Current CGPA</div>
              <div style={{ fontSize: 16, fontWeight: 600 }}>{studentProfile.currentGPA}</div>
            </div>
            <div style={{ gridColumn: "1/-1" }}>
              <div style={{ color: "#666", fontSize: 12 }}>Current Skills</div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 6 }}>
                {studentProfile.currentSkills.map((skill) => (
                  <span
                    key={skill}
                    style={{
                      backgroundColor: "#4f46e5",
                      color: "white",
                      padding: "4px 10px",
                      borderRadius: 4,
                      fontSize: 12,
                      fontWeight: 500,
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ROLE SELECTOR */}
        <div className="card">
          <h3>Select Target Role</h3>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {Object.keys(marketDataByRole).map((role) => (
              <button
                key={role}
                onClick={() => setSelectedRole(role)}
                style={{
                  backgroundColor: selectedRole === role ? "#4f46e5" : "#e5e7eb",
                  color: selectedRole === role ? "white" : "#111827",
                  border: "none",
                  padding: "10px 16px",
                  borderRadius: 6,
                  cursor: "pointer",
                  fontWeight: 500,
                }}
              >
                {role}
              </button>
            ))}
          </div>
        </div>

        {/* MARKET OVERVIEW */}
        <div className="card">
          <h3>📈 Market Overview: {selectedRole}</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginTop: 12 }}>
            <div>
              <div style={{ color: "#666", fontSize: 12 }}>Placed Students</div>
              <div style={{ fontSize: 24, fontWeight: 700, color: "#22c55e" }}>
                {marketData.placedStudentsCount}
              </div>
            </div>
            <div>
              <div style={{ color: "#666", fontSize: 12 }}>Placement Rate</div>
              <div style={{ fontSize: 24, fontWeight: 700, color: "#22c55e" }}>
                {marketData.placementRate}%
              </div>
            </div>
            <div>
              <div style={{ color: "#666", fontSize: 12 }}>Avg CGPA</div>
              <div style={{ fontSize: 24, fontWeight: 700, color: "#22c55e" }}>
                {marketData.avgCGPA}
              </div>
            </div>
          </div>
        </div>

        {/* READINESS SCORE */}
        <div
          className="card"
          style={{
            backgroundColor:
              gapAnalysis.readinessPercentage >= 80
                ? "#dcfce7"
                : gapAnalysis.readinessPercentage >= 50
                ? "#fef3c7"
                : "#fee2e2",
            borderLeft: `4px solid ${
              gapAnalysis.readinessPercentage >= 80
                ? "#16a34a"
                : gapAnalysis.readinessPercentage >= 50
                ? "#b45309"
                : "#991b1b"
            }`,
          }}
        >
          <h3>Your Readiness Score</h3>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 12 }}>
            <div>
              <div
                style={{
                  fontSize: 48,
                  fontWeight: 700,
                  color:
                    gapAnalysis.readinessPercentage >= 80
                      ? "#16a34a"
                      : gapAnalysis.readinessPercentage >= 50
                      ? "#b45309"
                      : "#991b1b",
                }}
              >
                {gapAnalysis.readinessPercentage}%
              </div>
            </div>
            <div>
              <div style={{ fontWeight: 600, marginBottom: 4 }}>
                {gapAnalysis.readinessPercentage >= 80
                  ? "✓ Strong Match"
                  : gapAnalysis.readinessPercentage >= 50
                  ? "⚠ Fair Match"
                  : "✗ Needs Work"}
              </div>
              <div style={{ color: "#666", fontSize: 14 }}>
                You have {gapAnalysis.presentSkills.length} of{" "}
                {marketData.topSkills.length} market-required skills
              </div>
            </div>
          </div>
        </div>

        {/* SKILL COMPARISON: PRESENT SKILLS */}
        {gapAnalysis.presentSkills.length > 0 && (
          <div className="card">
            <h3>✓ Skills You Have ({gapAnalysis.presentSkills.length})</h3>
            <div style={{ display: "grid", gap: 12, marginTop: 12 }}>
              {gapAnalysis.presentSkills.map((skill) => (
                <div
                  key={skill.skill}
                  style={{
                    padding: 12,
                    backgroundColor: "#dcfce7",
                    borderRadius: 8,
                    borderLeft: "4px solid #16a34a",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
                    <div>
                      <h4 style={{ margin: 0 }}>{skill.skill}</h4>
                      <div style={{ fontSize: 12, color: "#666", marginTop: 4 }}>
                        {skill.description}
                      </div>
                    </div>
                    <div style={{ textAlign: "right", whiteSpace: "nowrap" }}>
                      <div style={{ fontSize: 12, fontWeight: 600, color: "#16a34a" }}>
                        {skill.percentPlaced}%
                      </div>
                      <div style={{ fontSize: 11, color: "#666" }}>of placed</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SKILL GAP INSIGHTS: MISSING SKILLS */}
        {gapAnalysis.missingSkills.length > 0 && (
          <div className="card">
            <h3>⚠️ Missing Skills ({gapAnalysis.missingSkills.length})</h3>
            <div style={{ marginTop: 12 }}>
              {gapAnalysis.missingSkills.map((skill) => (
                <div
                  key={skill.skill}
                  style={{
                    padding: 12,
                    backgroundColor: "#fee2e2",
                    borderRadius: 8,
                    borderLeft: "4px solid #991b1b",
                    marginBottom: 12,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
                    <div style={{ flex: 1 }}>
                      <h4 style={{ margin: 0 }}>{skill.skill}</h4>
                      <div style={{ fontSize: 12, color: "#666", marginTop: 4, marginBottom: 6 }}>
                        {skill.description}
                      </div>
                      <div
                        style={{
                          display: "inline-block",
                          backgroundColor: "#fecaca",
                          color: "#991b1b",
                          padding: "4px 8px",
                          borderRadius: 4,
                          fontSize: 11,
                          fontWeight: 600,
                        }}
                      >
                        🔴 Critical: {skill.percentPlaced}% of placed students have this
                      </div>
                    </div>
                    <div
                      style={{
                        textAlign: "right",
                        whiteSpace: "nowrap",
                        marginLeft: 12,
                      }}
                    >
                      <div style={{ fontSize: 12, fontWeight: 600, color: "#666" }}>
                        📚 {skill.resourceType}
                      </div>
                      <div style={{ fontSize: 11, color: "#999", marginTop: 2 }}>
                        ~{skill.estimatedHours}h
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* LEARNING ROADMAP / RECOMMENDATIONS */}
        <div className="card" style={{ backgroundColor: "#f0f9ff" }}>
          <h3>📚 Recommended Learning Path</h3>
          <div style={{ marginTop: 12 }}>
            <p style={{ color: "#666", marginBottom: 12 }}>
              Based on market data, here's a prioritized roadmap to close your skill gaps:
            </p>
            {gapAnalysis.missingSkills.length > 0 ? (
              <ol style={{ marginLeft: 20 }}>
                {gapAnalysis.missingSkills
                  .sort((a, b) => b.percentPlaced - a.percentPlaced)
                  .slice(0, 5)
                  .map((skill, idx) => (
                    <li key={skill.skill} style={{ marginBottom: 12 }}>
                      <strong>{skill.skill}</strong> ({skill.resourceType})
                      <div style={{ fontSize: 12, color: "#666", marginTop: 4 }}>
                        {skill.estimatedHours} hours • {skill.description}
                      </div>
                    </li>
                  ))}
              </ol>
            ) : (
              <div style={{ color: "#16a34a", fontWeight: 600 }}>
                🎉 Excellent! You have all the primary skills. Consider advanced topics next!
              </div>
            )}
          </div>

          <p style={{ marginTop: 16, color: "#666", fontSize: 12 }}>
            💡 <strong>Tip:</strong> Focus on high-impact skills first (those held by 75%+ of placed students).
            Invest time building projects that showcase these skills.
          </p>
        </div>

        {/* BACKEND INTEGRATION COMMENT */}
        <div style={{ marginTop: 24, padding: 16, backgroundColor: "#f3f4f6", borderRadius: 8 }}>
          <h4 style={{ margin: 0, fontSize: 12 }}>🔧 Backend Integration (Production)</h4>
          <pre
            style={{
              fontSize: 11,
              color: "#666",
              marginTop: 8,
              overflow: "auto",
              backgroundColor: "#fff",
              padding: 12,
              borderRadius: 4,
            }}
          >
{`// REAL MARKET DATA FLOW:
// 1. GET /api/market/role-analytics/{role}
//    Returns: Aggregated skills from placed students database
//    Data includes: skill name, frequency, importance score
//
// 2. Skill data would come from:
//    - Campus placement database (anonymized)
//    - Job posting APIs (LinkedIn, Indeed)
//    - Industry reports (industry benchmarks)
//
// 3. ML Recommendations would predict:
//    - Skill learning sequence (prerequisites first)
//    - Estimated XP points per hour
//    - Salary impact per skill
//
// 4. Real-time insights:
//    - "This skill is trending up by 15% in demand"
//    - "You could land roles in: {related roles}"
//    - Feedback from mentors on skill relevance
//
// IMPLEMENTATION:
// useEffect(() => {
//   const fetchMarketData = async () => {
//     const res = await fetch(\`/api/market/role/\${selectedRole}\`);
//     setMarketData(await res.json());
//   };
//   fetchMarketData();
// }, [selectedRole]);`}
            </pre>
        </div>
      </div>
    </>
  );
};

export default SkillAnalytics;
