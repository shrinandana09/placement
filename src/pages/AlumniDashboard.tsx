import { useState } from "react";
import Navbar from "../components/navbar";

/**
 * ALUMNI CONNECT MODULE
 * Enables alumni to:
 * - Post job referrals for students
 * - Offer mentorship slots
 * - Stay connected with campus community
 */

interface JobReferral {
  id: number;
  company: string;
  role: string;
  location: string;
  applyLink: string;
  postedBy: string;
  postedDate: string;
}

interface MentorshipSlot {
  id: number;
  expertise: string;
  day: string;
  time: string;
  mentorName: string;
  status: "Available" | "Booked";
}

const AlumniDashboard = () => {
  // Mock alumni profile
  const alumniProfile = {
    name: "Rajesh Patel",
    company: "Google",
    batch: "2022",
  };

  // Referral state
  const [referrals, setReferrals] = useState<JobReferral[]>([
    {
      id: 1,
      company: "Microsoft",
      role: "Software Engineer",
      location: "Bangalore",
      applyLink: "https://careers.microsoft.com",
      postedBy: "Priya Sharma",
      postedDate: "2024-01-18",
    },
    {
      id: 2,
      company: "Amazon",
      role: "Product Manager",
      location: "Mumbai",
      applyLink: "https://amazon.jobs",
      postedBy: "Vikram Singh",
      postedDate: "2024-01-15",
    },
  ]);

  const [referralForm, setReferralForm] = useState({
    company: "",
    role: "",
    location: "",
    applyLink: "",
  });

  // Mentorship state
  const [mentorships, setMentorships] = useState<MentorshipSlot[]>([
    {
      id: 1,
      expertise: "Web Development",
      day: "Monday",
      time: "6:00–7:00 PM",
      mentorName: "Aisha Patel",
      status: "Available",
    },
    {
      id: 2,
      expertise: "Data Science",
      day: "Wednesday",
      time: "7:00–8:00 PM",
      mentorName: "Arjun Reddy",
      status: "Available",
    },
    {
      id: 3,
      expertise: "System Design",
      day: "Friday",
      time: "6:30–7:30 PM",
      mentorName: "Neha Gupta",
      status: "Booked",
    },
  ]);

  const [mentorshipForm, setMentorshipForm] = useState({
    expertise: "Web Development",
    day: "Monday",
    time: "6:00–7:00 PM",
  });

  const [activeTab, setActiveTab] = useState<"referrals" | "mentorship">("referrals");

  /**
   * POST JOB REFERRAL
   * In production:
   * - POST /api/alumni/referrals with form data
   * - Send notification to students matching criteria
   * - Store in database
   */
  const handlePostReferral = () => {
    if (!referralForm.company || !referralForm.role || !referralForm.location) {
      alert("Please fill all required fields");
      return;
    }

    const newReferral: JobReferral = {
      id: referrals.length + 1,
      ...referralForm,
      postedBy: alumniProfile.name,
      postedDate: new Date().toISOString().split("T")[0],
    };

    setReferrals([newReferral, ...referrals]);
    setReferralForm({ company: "", role: "", location: "", applyLink: "" });
    alert("✓ Job referral posted successfully!\nStudents will be notified.");
  };

  /**
   * ADD MENTORSHIP SLOT
   * In production:
   * - POST /api/alumni/mentorship with slot details
   * - Create calendar entry
   * - Enable students to book via app
   */
  const handleAddMentorship = () => {
    const newSlot: MentorshipSlot = {
      id: mentorships.length + 1,
      ...mentorshipForm,
      mentorName: alumniProfile.name,
      status: "Available",
    };

    setMentorships([...mentorships, newSlot]);
    setMentorshipForm({
      expertise: "Web Development",
      day: "Monday",
      time: "6:00–7:00 PM",
    });
    alert("✓ Mentorship slot added!\nStudents can now book this slot.");
  };

  const handleBookMentorship = (slotId: number) => {
    setMentorships(
      mentorships.map((slot) =>
        slot.id === slotId ? { ...slot, status: "Booked" as const } : slot
      )
    );
    alert("✓ Mentorship slot booked by a student!");
  };

  return (
    <>
      <Navbar />

      <div className="page">
        <h1>Alumni Connect</h1>

        {/* Welcome Card */}
        <div className="card" style={{ backgroundColor: "#eef2ff", borderLeft: "4px solid #4f46e5" }}>
          <h3>Welcome, {alumniProfile.name}!</h3>
          <p style={{ color: "#666", marginTop: 8 }}>
            {alumniProfile.company} • Batch {alumniProfile.batch}
          </p>
          <p style={{ marginTop: 12 }}>
            Help students by sharing job referrals and offering mentorship. Your experience matters!
          </p>
        </div>

        {/* Tab Navigation */}
        <div style={{ display: "flex", gap: 12, marginTop: 24, marginBottom: 24 }}>
          <button
            onClick={() => setActiveTab("referrals")}
            style={{
              backgroundColor: activeTab === "referrals" ? "#4f46e5" : "#e5e7eb",
              color: activeTab === "referrals" ? "white" : "#111827",
              border: "none",
              padding: "10px 16px",
              borderRadius: 6,
              cursor: "pointer",
              fontWeight: 500,
            }}
          >
            💼 Job Referrals
          </button>
          <button
            onClick={() => setActiveTab("mentorship")}
            style={{
              backgroundColor: activeTab === "mentorship" ? "#4f46e5" : "#e5e7eb",
              color: activeTab === "mentorship" ? "white" : "#111827",
              border: "none",
              padding: "10px 16px",
              borderRadius: 6,
              cursor: "pointer",
              fontWeight: 500,
            }}
          >
            🎓 Mentorship
          </button>
        </div>

        {/* REFERRALS TAB */}
        {activeTab === "referrals" && (
          <>
            {/* POST REFERRAL FORM */}
            <div className="card">
              <h3>📤 Post a Job Referral</h3>
              <p style={{ color: "#666", marginBottom: 16 }}>
                Help students discover opportunities at your company
              </p>

              <label>Company Name *</label>
              <input
                placeholder="e.g., Google, Microsoft, Amazon"
                value={referralForm.company}
                onChange={(e) => setReferralForm({ ...referralForm, company: e.target.value })}
              />

              <label style={{ marginTop: 12 }}>Job Role *</label>
              <input
                placeholder="e.g., Software Engineer, PM, Data Scientist"
                value={referralForm.role}
                onChange={(e) => setReferralForm({ ...referralForm, role: e.target.value })}
              />

              <label style={{ marginTop: 12 }}>Location *</label>
              <input
                placeholder="e.g., Bangalore, Mumbai, Remote"
                value={referralForm.location}
                onChange={(e) => setReferralForm({ ...referralForm, location: e.target.value })}
              />

              <label style={{ marginTop: 12 }}>Apply Link / URL</label>
              <input
                type="url"
                placeholder="https://careers.company.com/job-id"
                value={referralForm.applyLink}
                onChange={(e) => setReferralForm({ ...referralForm, applyLink: e.target.value })}
              />

              <button
                onClick={handlePostReferral}
                style={{ marginTop: 16, backgroundColor: "#16a34a" }}
              >
                Post Referral
              </button>
            </div>

            {/* REFERRALS LIST */}
            <div className="card">
              <h3>📋 Active Referrals ({referrals.length})</h3>
              {referrals.length > 0 ? (
                <div style={{ display: "grid", gap: 16 }}>
                  {referrals.map((ref) => (
                    <div
                      key={ref.id}
                      style={{
                        padding: 16,
                        backgroundColor: "#f9fafb",
                        borderRadius: 8,
                        borderLeft: "4px solid #16a34a",
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
                        <div>
                          <h4 style={{ margin: "0 0 6px 0" }}>{ref.company}</h4>
                          <div style={{ color: "#666", marginBottom: 8 }}>
                            <strong>{ref.role}</strong>
                          </div>
                          <div style={{ fontSize: 14, color: "#999", marginBottom: 8 }}>
                            📍 {ref.location}
                          </div>
                          <div style={{ fontSize: 12, color: "#999" }}>
                            Posted by {ref.postedBy} • {new Date(ref.postedDate).toLocaleDateString()}
                          </div>
                        </div>
                        <button
                          onClick={() =>
                            ref.applyLink
                              ? window.open(ref.applyLink, "_blank")
                              : alert("Apply link not available")
                          }
                          style={{
                            backgroundColor: "#4f46e5",
                            whiteSpace: "nowrap",
                            padding: "8px 12px",
                          }}
                        >
                          View & Apply
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ textAlign: "center", padding: 24, color: "#666" }}>
                  No referrals yet. Be the first to post one!
                </div>
              )}
            </div>
          </>
        )}

        {/* MENTORSHIP TAB */}
        {activeTab === "mentorship" && (
          <>
            {/* ADD MENTORSHIP FORM */}
            <div className="card">
              <h3>🎓 Offer Mentorship</h3>
              <p style={{ color: "#666", marginBottom: 16 }}>
                Share your expertise and help students grow
              </p>

              <label>Area of Expertise *</label>
              <select
                value={mentorshipForm.expertise}
                onChange={(e) =>
                  setMentorshipForm({ ...mentorshipForm, expertise: e.target.value })
                }
                style={{
                  padding: 10,
                  width: "100%",
                  maxWidth: "400px",
                  borderRadius: 6,
                  border: "1px solid #d1d5db",
                  cursor: "pointer",
                }}
              >
                <option>Web Development</option>
                <option>Mobile Development</option>
                <option>Data Science</option>
                <option>Machine Learning</option>
                <option>System Design</option>
                <option>DevOps</option>
                <option>Product Management</option>
                <option>Soft Skills</option>
              </select>

              <label style={{ marginTop: 12 }}>Available Day *</label>
              <select
                value={mentorshipForm.day}
                onChange={(e) => setMentorshipForm({ ...mentorshipForm, day: e.target.value })}
                style={{
                  padding: 10,
                  width: "100%",
                  maxWidth: "400px",
                  borderRadius: 6,
                  border: "1px solid #d1d5db",
                  cursor: "pointer",
                }}
              >
                <option>Monday</option>
                <option>Tuesday</option>
                <option>Wednesday</option>
                <option>Thursday</option>
                <option>Friday</option>
                <option>Saturday</option>
              </select>

              <label style={{ marginTop: 12 }}>Time Slot *</label>
              <select
                value={mentorshipForm.time}
                onChange={(e) => setMentorshipForm({ ...mentorshipForm, time: e.target.value })}
                style={{
                  padding: 10,
                  width: "100%",
                  maxWidth: "400px",
                  borderRadius: 6,
                  border: "1px solid #d1d5db",
                  cursor: "pointer",
                }}
              >
                <option>6:00–7:00 PM</option>
                <option>6:30–7:30 PM</option>
                <option>7:00–8:00 PM</option>
                <option>7:30–8:30 PM</option>
                <option>8:00–9:00 PM</option>
                <option>9:00–10:00 AM (Weekend)</option>
                <option>10:00–11:00 AM (Weekend)</option>
              </select>

              <button
                onClick={handleAddMentorship}
                style={{ marginTop: 16, backgroundColor: "#a21caf" }}
              >
                Add Mentorship Slot
              </button>
            </div>

            {/* MENTORSHIP SLOTS LIST */}
            <div className="card">
              <h3>👥 Available Mentorship ({mentorships.filter((m) => m.status === "Available").length})</h3>
              {mentorships.length > 0 ? (
                <div style={{ display: "grid", gap: 12 }}>
                  {mentorships.map((slot) => (
                    <div
                      key={slot.id}
                      style={{
                        padding: 16,
                        backgroundColor: slot.status === "Available" ? "#f3e8ff" : "#f9fafb",
                        borderRadius: 8,
                        borderLeft: `4px solid ${slot.status === "Available" ? "#a21caf" : "#d1d5db"}`,
                        opacity: slot.status === "Booked" ? 0.6 : 1,
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
                        <div>
                          <h4 style={{ margin: "0 0 6px 0" }}>{slot.expertise}</h4>
                          <div style={{ color: "#666", marginBottom: 8 }}>
                            <strong>{slot.day}</strong> • {slot.time}
                          </div>
                          <div style={{ fontSize: 12, color: "#999" }}>
                            Mentor: {slot.mentorName}
                          </div>
                        </div>
                        <div style={{ textAlign: "right" }}>
                          <div
                            style={{
                              display: "inline-block",
                              padding: "6px 12px",
                              backgroundColor:
                                slot.status === "Available" ? "#d1fae5" : "#fee2e2",
                              color: slot.status === "Available" ? "#059669" : "#991b1b",
                              borderRadius: 4,
                              fontSize: 12,
                              fontWeight: 600,
                              marginBottom: 8,
                            }}
                          >
                            {slot.status === "Available" ? "✓ Available" : "🔒 Booked"}
                          </div>
                          {slot.status === "Available" && (
                            <br />
                          )}
                          {slot.status === "Available" && (
                            <button
                              onClick={() => handleBookMentorship(slot.id)}
                              style={{
                                backgroundColor: "transparent",
                                border: "1px solid #a21caf",
                                color: "#a21caf",
                                padding: "6px 12px",
                                cursor: "pointer",
                                fontSize: 12,
                              }}
                            >
                              Book Slot
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ textAlign: "center", padding: 24, color: "#666" }}>
                  No mentorship slots yet. Add your first slot!
                </div>
              )}
            </div>
          </>
        )}

        {/* IMPACT STATS */}
        <div className="card" style={{ marginTop: 24, backgroundColor: "#dcfce7" }}>
          <h3>📊 Your Alumni Impact</h3>
          <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
            <div>
              <div style={{ fontSize: 20, fontWeight: 700, color: "#16a34a" }}>
                {referrals.length}
              </div>
              <div style={{ color: "#666", fontSize: 14 }}>Referrals Posted</div>
            </div>
            <div>
              <div style={{ fontSize: 20, fontWeight: 700, color: "#16a34a" }}>
                {mentorships.filter((m) => m.status === "Available").length}
              </div>
              <div style={{ color: "#666", fontSize: 14 }}>Available Slots</div>
            </div>
            <div>
              <div style={{ fontSize: 20, fontWeight: 700, color: "#16a34a" }}>
                {mentorships.filter((m) => m.status === "Booked").length}
              </div>
              <div style={{ color: "#666", fontSize: 14 }}>Students Mentored</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AlumniDashboard;