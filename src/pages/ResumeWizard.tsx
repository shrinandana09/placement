import { useState } from "react";
import Navbar from "../components/navbar";

const ResumeWizard = () => {
  const [skills, setSkills] = useState("");
  const [projects, setProjects] = useState("");
  const [education, setEducation] = useState("");

  return (
    <>
      <Navbar />
      <div className="page">
        <h2>Resume Wizard</h2>
        <div className="card">
          <label>Skills (comma separated)</label>
          <input value={skills} onChange={(e) => setSkills(e.target.value)} />

          <label style={{ marginTop: 8 }}>Projects</label>
          <input value={projects} onChange={(e) => setProjects(e.target.value)} />

          <label style={{ marginTop: 8 }}>Education</label>
          <input value={education} onChange={(e) => setEducation(e.target.value)} />

          <div style={{ marginTop: 12 }}>
            <button onClick={() => alert("Resume generated (mock)")}>Generate Resume</button>
          </div>
        </div>

        <div className="card">
          <h3>Preview</h3>
          <div><strong>Skills:</strong> {skills || "—"}</div>
          <div><strong>Projects:</strong> {projects || "—"}</div>
          <div><strong>Education:</strong> {education || "—"}</div>
        </div>
      </div>
    </>
  );
};

export default ResumeWizard;
