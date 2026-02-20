import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

const Navbar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div
      style={{
        background: "#111827",
        color: "white",
        padding: "14px 24px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <h3 style={{ cursor: "pointer" }} onClick={() => navigate("/")}>
        PlacementPro
      </h3>

      <div style={{ display: "flex", gap: "12px" }}>
        <button onClick={() => navigate("/placementbot")}>PlacementBot</button>
        <button onClick={() => { logout(); navigate("/login"); }}>
          Logout
        </button>
      </div>
    </div>
  );
};

export default Navbar;