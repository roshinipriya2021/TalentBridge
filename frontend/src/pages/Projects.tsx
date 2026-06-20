import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "../api/axios";
import Navbar from "../components/Navbar";

function Projects() {
  const [projects, setProjects] = useState<any[]>([]);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const res = await axios.get("/projects");
      setProjects(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "OPEN":
        return "#16a34a";
      case "IN_PROGRESS":
        return "#f59e0b";
      case "COMPLETED":
        return "#2563eb";
      default:
        return "#6b7280";
    }
  };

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
        <div
          style={{
            maxWidth: "1400px",
            margin: "0 auto",
          }}
        >
          <h1
            style={{
              color: "#6a0dad",
              marginBottom: "10px",
              fontSize: "40px",
            }}
          >
            🚀 Explore Projects
          </h1>

          <p
            style={{
              color: "#666",
              marginBottom: "35px",
            }}
          >
            Find exciting freelance opportunities and start earning.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fill,minmax(380px,1fr))",
              gap: "25px",
            }}
          >
            {projects.map((project) => (
              <div
                key={project.id}
                style={{
                  background: "white",
                  borderRadius: "20px",
                  padding: "25px",
                  boxShadow:
                    "0 8px 25px rgba(0,0,0,0.08)",
                  transition: "0.3s",
                  border: "1px solid #eee",
                }}
              >
                {/* TITLE */}

                <h2
                  style={{
                    color: "#6a0dad",
                    marginBottom: "12px",
                  }}
                >
                  {project.title}
                </h2>

                {/* DESCRIPTION */}

                <p
                  style={{
                    color: "#555",
                    lineHeight: "1.6",
                    marginBottom: "20px",
                  }}
                >
                  {project.description}
                </p>

                {/* CATEGORY */}

                {project.category && (
                  <div
                    style={{
                      display: "inline-block",
                      background: "#ede9fe",
                      color: "#6a0dad",
                      padding: "6px 12px",
                      borderRadius: "20px",
                      fontWeight: "bold",
                      marginBottom: "15px",
                    }}
                  >
                    📂 {project.category}
                  </div>
                )}

                {/* SKILLS */}

                {project.skills && (
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "8px",
                      marginBottom: "20px",
                    }}
                  >
                    {project.skills
                      .split(",")
                      .map(
                        (
                          skill: string,
                          index: number
                        ) => (
                          <span
                            key={index}
                            style={{
                              background: "#f3f4f6",
                              padding: "6px 12px",
                              borderRadius: "20px",
                              fontSize: "14px",
                            }}
                          >
                            {skill.trim()}
                          </span>
                        )
                      )}
                  </div>
                )}

                {/* DETAILS */}

                <div
                  style={{
                    display: "grid",
                    gap: "10px",
                    marginBottom: "20px",
                  }}
                >
                  <p>
                    💰 <strong>Budget:</strong> ₹
                    {project.budget}
                  </p>

                  <p>
                    👤 <strong>Client:</strong>{" "}
                    {project.client?.name}
                  </p>

                  <p>
                    📅 <strong>Deadline:</strong>{" "}
                    {new Date(
                      project.deadline
                    ).toLocaleDateString()}
                  </p>
                </div>

                {/* STATUS */}

                <span
                  style={{
                    background: getStatusColor(
                      project.status
                    ),
                    color: "white",
                    padding: "8px 14px",
                    borderRadius: "20px",
                    fontSize: "14px",
                    fontWeight: "bold",
                  }}
                >
                  {project.status}
                </span>

                {/* BUTTON */}

                <div
                  style={{
                    marginTop: "25px",
                  }}
                >
                  <Link
                    to={`/projects/${project.id}`}
                  >
                    <button
                      style={{
                        width: "100%",
                        background:
                          "linear-gradient(135deg,#6a0dad,#9333ea)",
                        color: "white",
                        border: "none",
                        padding: "14px",
                        borderRadius: "12px",
                        cursor: "pointer",
                        fontWeight: "bold",
                        fontSize: "15px",
                      }}
                    >
                      View Project →
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Projects;