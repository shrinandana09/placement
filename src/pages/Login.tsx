import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

const Login = () => {
  const [role, setRole] = useState<"TPO" | "STUDENT" | "ALUMNI">("STUDENT");

  const auth = useAuth();          // 👈 important change
  const navigate = useNavigate();

  const handleLogin = () => {
    auth.login(role);

    switch (role) {
      case "TPO":
        navigate("/tpo/dashboard");
        break;
      case "STUDENT":
        navigate("/student/dashboard");
        break;
      case "ALUMNI":
        navigate("/alumni/dashboard");
        break;
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>PlacementPro Login</h2>

      <label>Select Role:</label>
      <br />

      <select
        value={role}
        onChange={(e) =>
          setRole(e.target.value as "TPO" | "STUDENT" | "ALUMNI")
        }
      >
        <option value="TPO">TPO</option>
        <option value="STUDENT">Student</option>
        <option value="ALUMNI">Alumni</option>
      </select>

      <br /><br />

      <button onClick={handleLogin}>Login</button>
    </div>
  );
};

export default Login;