import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "../api/axios";
import Navbar from "../components/Navbar";
function Dashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProjects: 0,
    totalBids: 0,
    totalContracts: 0,
    totalMilestones: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await axios.get("/dashboard");
      setStats(res.data);
    } catch (error) {
      console.error("Error fetching dashboard stats:", error);
    }
  };

  return (
    <div style={{ padding: "30px" }}>
        <Navbar />

  <div style={{ padding: "30px" }}>
  </div>
      <h1>TalentBridge Dashboard 🚀</h1>


      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
          marginTop: "30px",
        }}
      >
        <div
          style={{
            border: "1px solid #ddd",
            padding: "20px",
            borderRadius: "10px",
          }}
        >
          <h3>Total Users</h3>
          <h2>{stats.totalUsers}</h2>
        </div>

        <div
          style={{
            border: "1px solid #ddd",
            padding: "20px",
            borderRadius: "10px",
          }}
        >
          <h3>Total Projects</h3>
          <h2>{stats.totalProjects}</h2>
        </div>

        <div
          style={{
            border: "1px solid #ddd",
            padding: "20px",
            borderRadius: "10px",
          }}
        >
          <h3>Total Bids</h3>
          <h2>{stats.totalBids}</h2>
        </div>

        <div
          style={{
            border: "1px solid #ddd",
            padding: "20px",
            borderRadius: "10px",
          }}
        >
          <h3>Total Contracts</h3>
          <h2>{stats.totalContracts}</h2>
        </div>

        <div
          style={{
            border: "1px solid #ddd",
            padding: "20px",
            borderRadius: "10px",
          }}
        >
          <h3>Total Milestones</h3>
          <h2>{stats.totalMilestones}</h2>
        </div>
      </div>

      <div style={{ marginTop: "40px" }}>
        <Link to="/projects">
          <button
            style={{
              padding: "10px 20px",
              cursor: "pointer",
            }}
          >
            View Projects
          </button>
        </Link>
        <Link to="/create-project">
  <button
    style={{
      padding: "10px 20px",
      marginLeft: "10px",
      cursor: "pointer",
    }}
  >
    Create Project
  </button>
</Link>
      </div>
    </div>
  );
}

export default Dashboard;