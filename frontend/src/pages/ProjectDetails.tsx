import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "../api/axios";
import Navbar from "../components/Navbar";

function ProjectDetails() {
  const { id } = useParams();

  const [project, setProject] = useState<any>(null);
  const [milestones, setMilestones] = useState<any[]>([]);
  const [bids, setBids] = useState<any[]>([]);

  useEffect(() => {
  fetchProject();
  fetchMilestones();
  fetchBids();
}, []);

  const fetchProject = async () => {
    try {
      const res = await axios.get(`/projects/${id}`);

      setProject(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchMilestones = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        `/projects/${id}/milestones`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMilestones(res.data);
    } catch (error) {
      console.error(error);
    }
  };
  const fetchBids = async () => {
  try {
    const token = localStorage.getItem("token");

    const res = await axios.get(
      `/projects/${id}/bids`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    setBids(res.data);
  } catch (error) {
    console.error(error);
  }
};

  if (!project) {
    return <h2>Loading...</h2>;
  }

  return (
    <>
      <Navbar />

      <div style={{ padding: "30px" }}>
        <h1>{project.title}</h1>

        <p>{project.description}</p>

        <h3>Budget: ₹{project.budget}</h3>

        <h3>Status: {project.status}</h3>

        <h3>Client: {project.client?.name}</h3>

        <hr style={{ margin: "30px 0" }} />

        <h2>📌 Project Milestones</h2>

        {milestones.length === 0 ? (
          <p>No milestones found.</p>
        ) : (
          milestones.map((milestone) => (
            <div
              key={milestone.id}
              style={{
                border: "1px solid #ddd",
                padding: "15px",
                marginTop: "15px",
                borderRadius: "10px",
              }}
            >
              <h3>{milestone.title}</h3>

              <p>{milestone.description}</p>

              <strong>Status: {milestone.status}</strong>
            </div>
          ))
        )}
        <hr style={{ margin: "30px 0" }} />

<h2>💰 Project Bids</h2>

{bids.length === 0 ? (
  <p>No bids yet.</p>
) : (
  bids.map((bid) => (
    <div
      key={bid.id}
      style={{
        border: "1px solid #ddd",
        padding: "15px",
        marginTop: "15px",
        borderRadius: "10px",
      }}
    >
      <h3>{bid.freelancer?.name}</h3>

      <p>Bid Amount: ₹{bid.amount}</p>

      <p>Estimated Time: {bid.estimatedTime}</p>

      <p>{bid.coverLetter}</p>

      <strong>Status: {bid.status}</strong>
    </div>
  ))
)}
      </div>
    </>
  );
}

export default ProjectDetails;