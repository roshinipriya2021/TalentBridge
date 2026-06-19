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
            marginBottom: "30px",
          }}
        >
          📁 Projects
        </h1>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(350px, 1fr))",
            gap: "20px",
          }}
        >
          {projects.map((project) => (
            <div
              key={project.id}
              style={{
                background: "white",
                padding: "25px",
                borderRadius: "15px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              }}
            >
              <h2
                style={{
                  color: "#6a0dad",
                  marginBottom: "10px",
                }}
              >
                {project.title}
              </h2>

              <p
                style={{
                  color: "#666",
                  marginBottom: "15px",
                }}
              >
                {project.description}
              </p>

              <p>
                <strong>💰 Budget:</strong> ₹{project.budget}
              </p>

              <p>
                <strong>📊 Status:</strong> {project.status}
              </p>

              <p>
                <strong>👤 Client:</strong>{" "}
                {project.client?.name || "Unknown"}
              </p>

              <Link to={`/projects/${project.id}`}>
                <button
                  style={{
                    marginTop: "15px",
                    backgroundColor: "#6a0dad",
                    color: "white",
                    border: "none",
                    padding: "10px 16px",
                    borderRadius: "8px",
                    cursor: "pointer",
                  }}
                >
                  Open Project
                </button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Projects;