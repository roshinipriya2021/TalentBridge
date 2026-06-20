import { useState } from "react";
import axios from "../api/axios";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
function CreateProject() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [budget, setBudget] = useState("");
  const [deadline, setDeadline] = useState("");
  const [category, setCategory] = useState("");
const [skills, setSkills] = useState("");
  const handleSubmit = async () => {
    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "/projects",
        {
  title,
  description,
  category,
  skills,
  budget: Number(budget),
  deadline,
},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Project Created Successfully");

      navigate("/projects");
    } catch (error) {
      console.error(error);
      alert("Failed to create project");
    }
  };

  return (  <>
    <Navbar />

    <div
      style={{
        maxWidth: "500px",
        margin: "50px auto",
        display: "flex",
        flexDirection: "column",
        gap: "15px",
      }}
    >
      <h1>Create Project</h1>

      <input
        type="text"
        placeholder="Project Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Project Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <input
  type="text"
  placeholder="Category (Web Development)"
  value={category}
  onChange={(e) =>
    setCategory(e.target.value)
  }
/>

<input
  type="text"
  placeholder="Skills (React, Node.js)"
  value={skills}
  onChange={(e) =>
    setSkills(e.target.value)
  }
/>
      <input
        type="number"
        placeholder="Budget"
        value={budget}
        onChange={(e) => setBudget(e.target.value)}
      />

      <input
        type="date"
        value={deadline}
        onChange={(e) => setDeadline(e.target.value)}
      />

      <button onClick={handleSubmit}>
        Create Project
      </button>
    </div>
  </>
);

}

export default CreateProject;