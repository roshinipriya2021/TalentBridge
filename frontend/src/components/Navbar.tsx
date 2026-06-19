import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <nav
      style={{
        backgroundColor: "#6a0dad",
        color: "white",
        padding: "15px 30px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <h2 style={{ margin: 0 }}>
        TalentBridge 🚀
      </h2>

      <div
        style={{
          display: "flex",
          gap: "20px",
          alignItems: "center",
        }}
      >
        <Link
          to="/dashboard"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          Dashboard
        </Link>

        <Link
          to="/projects"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          Projects
        </Link>
        
        <Link to="/chat">
  Chat
</Link>

        <Link
          to="/create-project"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          New Project
        </Link>

        <button
          onClick={handleLogout}
          style={{
            backgroundColor: "white",
            color: "#6a0dad",
            border: "none",
            padding: "8px 15px",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;