import Navbar from "../components/navbar";

const SkillAnalytics = () => {
  const target = "Frontend Engineer";
  const missing = ["React", "TypeScript", "Testing", "Design Systems"];

  return (
    <>
      <Navbar />
      <div className="page">
        <h2>Skill Gap Analytics</h2>
        <div className="card">
          <h3>Target Role: {target}</h3>
          <p>Missing skills:</p>
          <ul>
            {missing.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </div>

        <div className="card">
          <h3>Recommendations</h3>
          <div>- Take a TypeScript course</div>
          <div>- Build small projects focusing on testing</div>
          <div>- Learn component libraries and design tokens</div>
        </div>
      </div>
    </>
  );
};

export default SkillAnalytics;
