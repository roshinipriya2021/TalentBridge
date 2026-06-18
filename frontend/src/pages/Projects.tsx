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

      <div style={{ padding: "20px" }}>
        <h1>Projects</h1>

        {projects.map((project) => (
          <div
            key={project.id}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              marginBottom: "15px",
              borderRadius: "8px",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
            }}
          >
            <Link
              to={`/projects/${project.id}`}
              style={{
                textDecoration: "none",
                color: "#6a0dad",
                cursor: "pointer",
              }}>
              <h2
  style={{
    cursor: "pointer",
    color: "blue",
  }}
  onClick={() => window.location.href = `/projects/${project.id}`}
>
  {project.title}
</h2>
            </Link>

            <p>{project.description}</p>

            <p>
              <strong>Budget:</strong> ₹{project.budget}
            </p>

            <p>
              <strong>Status:</strong> {project.status}
            </p>

            <p>
              <strong>Client:</strong>{" "}
              {project.client?.name || "Unknown"}
            </p>
          </div>
        ))}
      </div>
    </>
  );
}

export default Projects;