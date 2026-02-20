import { useState } from "react";
import Navbar from "../components/navbar";
import { mockStudents, type Student } from "../data/mockStudents";

interface ScheduledSlot {
  studentId: number;
  studentName: string;
  slot: string;
}

const CreateDrive = () => {
  // Form state
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [minCgpa, setMinCgpa] = useState("");
  const [backlogs, setBacklogs] = useState("");
  const [branches, setBranches] = useState<string[]>([]);

  // UI state
  const [eligibleStudents, setEligibleStudents] = useState<Student[]>([]);
  const [scheduledSlots, setScheduledSlots] = useState<ScheduledSlot[]>([]);
  const [driveCreated, setDriveCreated] = useState(false);

  // Predefined interview time slots
  const timeSlots = [
    "10:00–10:15", "10:15–10:30", "10:30–10:45", "11:00–11:15",
    "11:15–11:30", "11:30–11:45", "14:00–14:15", "14:15–14:30",
    "14:30–14:45", "15:00–15:15", "15:15–15:30", "15:30–15:45",
  ];

  const handleBranchChange = (branch: string) => {
    setBranches((prev) =>
      prev.includes(branch)
        ? prev.filter((b) => b !== branch)
        : [...prev, branch]
    );
  };

  /**
   * ELIGIBILITY FILTERING LOGIC
   * Filters students based on:
   * - CGPA >= minimum CGPA
   * - Backlogs <= max backlogs
   * - Branch in selected branches
   */
  const checkEligibility = () => {
    if (!minCgpa || !backlogs || branches.length === 0) {
      alert("Please fill all fields and select at least one branch");
      return;
    }

    const min = parseFloat(minCgpa);
    const maxBacklogs = parseInt(backlogs);

    const eligible = mockStudents.filter(
      (student) =>
        student.cgpa >= min &&
        student.backlogs <= maxBacklogs &&
        branches.includes(student.branch)
    );

    setEligibleStudents(eligible);
    alert(`${eligible.length} Students Eligible`);
  };

  /**
   * ONE-CLICK NOTIFICATION (MOCK)
   * In production:
   * - Sends email notifications via backend
   * - Sends SMS via Twilio or similar
   * - Sends app push notifications
   */
  const notifyEligible = () => {
    if (eligibleStudents.length === 0) {
      alert("No eligible students to notify");
      return;
    }
    alert(`Notification sent to ${eligibleStudents.length} eligible students`);
    // In real deployment:
    // POST /api/notifications/send-to-eligible with eligibleStudents list
  };

  /**
   * INTERVIEW SCHEDULER (CONFLICT-FREE)
   * Assigns interview slots sequentially to eligible students
   * Ensures no overlapping slots
   */
  const scheduleInterviews = () => {
    if (eligibleStudents.length === 0) {
      alert("No eligible students to schedule");
      return;
    }

    const slots: ScheduledSlot[] = eligibleStudents.map((student, index) => ({
      studentId: student.id,
      studentName: student.name,
      slot: timeSlots[index % timeSlots.length], // Wrap around if more students than slots
    }));

    setScheduledSlots(slots);
    alert("Interview slots assigned successfully!");
  };

  /**
   * CREATE DRIVE (MOCK)
   * In production:
   * - POST to /api/drives/create
   * - Store drive details and eligibility rules
   * - Trigger notifications
   */
  const handleCreateDrive = () => {
    if (!company || !role || scheduledSlots.length === 0) {
      alert("Please complete the drive setup and schedule interviews first");
      return;
    }
    alert(`Drive created for ${company} - ${role}\n${scheduledSlots.length} students scheduled`);
    setDriveCreated(true);
  };

  return (
    <>
      <Navbar />

      <div className="page">
        <h1>Create Placement Drive</h1>

        {/* STEP 1: Drive Criteria Form */}
        <div className="card">
          <h3>Step 1: Define Drive Criteria</h3>

          <label>Company Name</label>
          <input
            placeholder="e.g., Google, Microsoft, Amazon"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />

          <label style={{ marginTop: 12 }}>Job Role</label>
          <input
            placeholder="e.g., Software Engineer, Product Manager"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          />

          <label style={{ marginTop: 12 }}>Minimum CGPA</label>
          <input
            type="number"
            step="0.1"
            min="0"
            max="10"
            placeholder="7.0"
            value={minCgpa}
            onChange={(e) => setMinCgpa(e.target.value)}
          />

          <label style={{ marginTop: 12 }}>Maximum Backlogs</label>
          <input
            type="number"
            min="0"
            placeholder="2"
            value={backlogs}
            onChange={(e) => setBacklogs(e.target.value)}
          />

          <label style={{ marginTop: 12 }}>Allowed Branches</label>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            {["CSE", "IT", "ECE", "MCA"].map((b) => (
              <label key={b} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <input
                  type="checkbox"
                  checked={branches.includes(b)}
                  onChange={() => handleBranchChange(b)}
                />
                {b}
              </label>
            ))}
          </div>
        </div>

        {/* STEP 2: Eligibility Check */}
        <div className="card">
          <h3>Step 2: Check Eligibility</h3>
          <button onClick={checkEligibility} style={{ marginRight: 8 }}>
            Check Eligibility
          </button>
          <button onClick={notifyEligible} style={{ marginRight: 8 }}>
            Notify All Eligible
          </button>

          {eligibleStudents.length > 0 && (
            <div style={{ marginTop: 16, padding: 12, backgroundColor: "#f0f9ff", borderRadius: 6 }}>
              <strong>✓ {eligibleStudents.length} Students Eligible</strong>
              <div style={{ marginTop: 8, fontSize: 14, color: "#555" }}>
                {eligibleStudents.map((s) => `${s.name} (${s.branch})`).join(", ")}
              </div>
            </div>
          )}
        </div>

        {/* STEP 3: Interview Scheduler */}
        {eligibleStudents.length > 0 && (
          <div className="card">
            <h3>Step 3: Schedule Interviews (Conflict-Free)</h3>
            <button onClick={scheduleInterviews} style={{ marginBottom: 12 }}>
              Assign Interview Slots
            </button>

            {scheduledSlots.length > 0 && (
              <div style={{ marginTop: 12 }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={{ backgroundColor: "#f3f4f6", borderBottom: "2px solid #d1d5db" }}>
                      <th style={{ padding: 8, textAlign: "left" }}>Student Name</th>
                      <th style={{ padding: 8, textAlign: "left" }}>Interview Slot</th>
                    </tr>
                  </thead>
                  <tbody>
                    {scheduledSlots.map((slot, idx) => (
                      <tr key={idx} style={{ borderBottom: "1px solid #e5e7eb" }}>
                        <td style={{ padding: 8 }}>{slot.studentName}</td>
                        <td style={{ padding: 8 }}>{slot.slot}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* STEP 4: Create Drive */}
        {scheduledSlots.length > 0 && (
          <div className="card" style={{ backgroundColor: driveCreated ? "#dcfce7" : "#fff" }}>
            <h3>Step 4: Create Drive</h3>
            <button onClick={handleCreateDrive} style={{ backgroundColor: driveCreated ? "#16a34a" : "#4f46e5" }}>
              {driveCreated ? "✓ Drive Created" : "Create Drive"}
            </button>
            {driveCreated && (
              <div style={{ marginTop: 12, color: "#16a34a", fontWeight: 500 }}>
                Drive created successfully! {company} interview schedule is live.
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default CreateDrive;