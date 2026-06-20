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
    background: "#6a0dad",
    padding: "15px 40px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    color: "white",
    boxShadow: "0 3px 10px rgba(0,0,0,0.2)",
  }}
>
  <h1
    style={{
      margin: 0,
      fontSize: "32px",
      color: "white",
    }}
  >
    TalentBridge 🚀
  </h1>

  <div
    style={{
      display: "flex",
      gap: "30px",
      alignItems: "center",
    }}
  >
    <Link
      to="/dashboard"
      style={{ color: "white", textDecoration: "none" }}
    >
      Dashboard
    </Link>

    <Link
      to="/projects"
      style={{ color: "white", textDecoration: "none" }}
    >
      Projects
    </Link>

    <Link
      to="/chat"
      style={{ color: "white", textDecoration: "none" }}
    >
      Chat
    </Link>
    <Link to="/payments"
          style={{ color: "white", textDecoration: "none" }}
          
        >Payments</Link>    

    <Link
      to="/profile"
      style={{ color: "white", textDecoration: "none" }}
    >
      Profile
    </Link>

    <Link
      to="/create-project"
      style={{ color: "white", textDecoration: "none" }}
    >
      New Project
    </Link>

    <button
      onClick={handleLogout}
      style={{
        background: "white",
        color: "#6a0dad",
        border: "none",
        padding: "10px 20px",
        borderRadius: "8px",
        cursor: "pointer",
        fontWeight: "bold",
      }}
    >
      Logout
    </button>
  </div>
</nav>
  );
}

export default Navbar;