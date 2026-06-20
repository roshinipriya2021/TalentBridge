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

      <div
  style={{
    padding: "40px",
    backgroundColor: "#f5f3ff",
    minHeight: "100vh",
  }}
>
        <div
  style={{
    background: "white",
    padding: "25px",
    borderRadius: "15px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    marginBottom: "25px",
  }}
>
  <h1 style={{ color: "#6a0dad" }}>
    📁 {project.title}
  </h1>

  <p>{project.description}</p>

  <p>
    <strong>💰 Budget:</strong> ₹{project.budget}
  </p>

  <p>
    <strong>📊 Status:</strong> {project.status}
  </p>

  <p>
    <strong>👤 Client:</strong>{" "}
    {project.client?.name}
  </p>
</div>

        <hr style={{ margin: "30px 0" }} />

        <h2 style={{ color: "#6a0dad" }}>
  📌 Project Milestones
</h2>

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

<h2 style={{ color: "#6a0dad" }}>
  💰 Project Bids
</h2>

{bids.length === 0 ? (
  <p>No bids yet.</p>
) : (
  bids.map((bid) => (
  <div
    key={bid.id}
    style={{
      background: "white",
      padding: "20px",
      borderRadius: "15px",
      marginTop: "15px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    }}
  >
    <h3
      style={{
        color: "#6a0dad",
      }}
    >
      👤 {bid.freelancer?.name}
    </h3>

    <p>
      💰 <strong>Bid:</strong> ₹{bid.amount}
    </p>

    <p>
      ⏳ <strong>Time:</strong>{" "}
      {bid.estimatedTime}
    </p>

    <p>
      📝 {bid.coverLetter}
    </p>

    <p>
      Status:
      <span
        style={{
          marginLeft: "10px",
          color:
            bid.status === "ACCEPTED"
              ? "green"
              : bid.status === "REJECTED"
              ? "red"
              : "#f59e0b",
          fontWeight: "bold",
        }}
      >
        {bid.status}
      </span>
    </p>

    <div
      style={{
        display: "flex",
        gap: "10px",
        marginTop: "15px",
      }}
    >
      <button
        onClick={() =>
          window.location.href =
            `/profile/${bid.freelancerId}`
        }
        style={{
          background: "#2563eb",
          color: "white",
          border: "none",
          padding: "10px 16px",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        View Profile
      </button>

      <button
        onClick={() => acceptBid(bid.id)}
        style={{
          background: "#16a34a",
          color: "white",
          border: "none",
          padding: "10px 16px",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Accept
      </button>

      <button
        onClick={() => rejectBid(bid.id)}
        style={{
          background: "#dc2626",
          color: "white",
          border: "none",
          padding: "10px 16px",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Reject
      </button>
    </div>
  </div>
))
)}
      </div>
    </>
  );
}

export default ProjectDetails;