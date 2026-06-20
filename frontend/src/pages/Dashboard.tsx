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
      console.error(error);
    }
  };

  const statCard = (
    title: string,
    value: number,
    icon: string
  ) => (
    <div
      style={{
        background: "white",
        borderRadius: "20px",
        padding: "25px",
        boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
        textAlign: "center",
      }}
    >
      <div
        style={{
          fontSize: "40px",
          marginBottom: "10px",
        }}
      >
        {icon}
      </div>

      <h3
        style={{
          color: "#666",
          marginBottom: "10px",
        }}
      >
        {title}
      </h3>

      <h1
        style={{
          color: "#6a0dad",
          margin: 0,
        }}
      >
        {value}
      </h1>
    </div>
  );

  return (
    <>
      <Navbar />

      <div
        style={{
          minHeight: "100vh",
          background: "#f5f3ff",
          padding: "40px",
        }}
      >
        {/* HERO SECTION */}

        <div
          style={{
            background:
              "linear-gradient(135deg,#6a0dad,#9333ea)",
            color: "white",
            padding: "40px",
            borderRadius: "25px",
            marginBottom: "35px",
            boxShadow:
              "0 10px 25px rgba(0,0,0,0.15)",
          }}
        >
          <h1
            style={{
              margin: 0,
              fontSize: "40px",
            }}
          >
            🚀 TalentBridge Dashboard
          </h1>

          <p
            style={{
              marginTop: "10px",
              opacity: 0.9,
              fontSize: "18px",
            }}
          >
            Manage projects, bids, contracts and
            freelancers in one place.
          </p>
        </div>

        {/* STATS */}

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(220px,1fr))",
            gap: "20px",
          }}
        >
          {statCard(
            "Users",
            stats.totalUsers,
            "👥"
          )}

          {statCard(
            "Projects",
            stats.totalProjects,
            "📁"
          )}

          {statCard(
            "Bids",
            stats.totalBids,
            "💰"
          )}

          {statCard(
            "Contracts",
            stats.totalContracts,
            "📄"
          )}

          {statCard(
            "Milestones",
            stats.totalMilestones,
            "🎯"
          )}
        </div>

        {/* QUICK ACTIONS */}

        <div
          style={{
            marginTop: "40px",
            background: "white",
            padding: "30px",
            borderRadius: "20px",
            boxShadow:
              "0 8px 20px rgba(0,0,0,0.08)",
          }}
        >
          <h2
            style={{
              color: "#6a0dad",
              marginBottom: "20px",
            }}
          >
            ⚡ Quick Actions
          </h2>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "15px",
            }}
          >
            <Link to="/projects">
              <button
                style={{
                  background:
                    "#6a0dad",
                  color: "white",
                  border: "none",
                  padding:
                    "12px 20px",
                  borderRadius:
                    "10px",
                  cursor: "pointer",
                  fontWeight:
                    "bold",
                }}
              >
                📁 View Projects
              </button>
            </Link>

            <Link to="/create-project">
              <button
                style={{
                  background:
                    "#9333ea",
                  color: "white",
                  border: "none",
                  padding:
                    "12px 20px",
                  borderRadius:
                    "10px",
                  cursor: "pointer",
                  fontWeight:
                    "bold",
                }}
              >
                ➕ Create Project
              </button>
            </Link>

            <Link to="/profile">
              <button
                style={{
                  background:
                    "#7c3aed",
                  color: "white",
                  border: "none",
                  padding:
                    "12px 20px",
                  borderRadius:
                    "10px",
                  cursor: "pointer",
                  fontWeight:
                    "bold",
                }}
              >
                👤 My Profile
              </button>
            </Link>

            <Link to="/chat">
              <button
                style={{
                  background:
                    "#4f46e5",
                  color: "white",
                  border: "none",
                  padding:
                    "12px 20px",
                  borderRadius:
                    "10px",
                  cursor: "pointer",
                  fontWeight:
                    "bold",
                }}
              >
                💬 Chat
              </button>
            </Link>
          </div>
        </div>

        {/* PLATFORM SUMMARY */}

        <div
          style={{
            marginTop: "35px",
            background: "white",
            padding: "30px",
            borderRadius: "20px",
            boxShadow:
              "0 8px 20px rgba(0,0,0,0.08)",
          }}
        >
          <h2
            style={{
              color: "#6a0dad",
            }}
          >
            📊 Platform Summary
          </h2>

          <p>
            TalentBridge currently has{" "}
            <strong>
              {stats.totalUsers}
            </strong>{" "}
            users,{" "}
            <strong>
              {stats.totalProjects}
            </strong>{" "}
            projects,{" "}
            <strong>
              {stats.totalBids}
            </strong>{" "}
            bids and{" "}
            <strong>
              {stats.totalContracts}
            </strong>{" "}
            active contracts.
          </p>
        </div>
      </div>
    </>
  );
}

export default Dashboard;