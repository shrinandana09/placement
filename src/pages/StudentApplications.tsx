import Navbar from "../components/navbar";

const mockApps = [
  { id: 1, company: "Acme Corp", role: "Frontend", status: "Applied" },
  { id: 2, company: "Globex", role: "Backend", status: "Interview" },
  { id: 3, company: "Initech", role: "Fullstack", status: "Selected" },
];

const StudentApplications = () => {
  return (
    <>
      <Navbar />
      <div className="page">
        <h2>My Applications</h2>
        {mockApps.map((a) => (
          <div className="card" key={a.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <strong>{a.company}</strong>
              <div style={{ color: "#555" }}>{a.role}</div>
            </div>
            <div>
              <div style={{ marginBottom: 8 }}>{a.status}</div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default StudentApplications;
