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

  const cardStyle = {
    background: "white",
    borderRadius: "15px",
    padding: "25px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    textAlign: "center" as const,
    transition: "0.3s",
  };

  return (
    <>
      <Navbar />

      <div
        style={{
          padding: "40px",
          backgroundColor: "#f5f3ff",
          minHeight: "100vh",
        }}
      >
        <h1
          style={{
            color: "#6a0dad",
            marginBottom: "10px",
          }}
        >
          TalentBridge Dashboard 🚀
        </h1>

        <p
          style={{
            color: "#666",
            marginBottom: "30px",
          }}
        >
          Welcome to your freelancing platform overview.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "20px",
          }}
        >
          <div style={cardStyle}>
            <h3>👥 Users</h3>
            <h1>{stats.totalUsers}</h1>
          </div>

          <div style={cardStyle}>
            <h3>📁 Projects</h3>
            <h1>{stats.totalProjects}</h1>
          </div>

          <div style={cardStyle}>
            <h3>💰 Bids</h3>
            <h1>{stats.totalBids}</h1>
          </div>

          <div style={cardStyle}>
            <h3>📄 Contracts</h3>
            <h1>{stats.totalContracts}</h1>
          </div>

          <div style={cardStyle}>
            <h3>🎯 Milestones</h3>
            <h1>{stats.totalMilestones}</h1>
          </div>
        </div>

        <div
          style={{
            marginTop: "40px",
            display: "flex",
            gap: "15px",
          }}
        >
          <Link to="/projects">
            <button
              style={{
                backgroundColor: "#6a0dad",
                color: "white",
                border: "none",
                padding: "12px 20px",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              View Projects
            </button>
          </Link>

          <Link to="/create-project">
            <button
              style={{
                backgroundColor: "#9333ea",
                color: "white",
                border: "none",
                padding: "12px 20px",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              Create Project
            </button>
          </Link>
        </div>
      </div>
    </>
  );
}

export default Dashboard;