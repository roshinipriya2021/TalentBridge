import { Link } from "react-router-dom";

function Home() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f5f3ff",
      }}
    >
      {/* NAVBAR */}

      <nav
        style={{
          background: "white",
          padding: "20px 50px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
        }}
      >
        <h1
          style={{
            color: "#6a0dad",
            margin: 0,
          }}
        >
          🚀 TalentBridge
        </h1>

        <div
          style={{
            display: "flex",
            gap: "15px",
          }}
        >
          <Link to="/login">
            <button
              style={{
                background: "#6a0dad",
                color: "white",
                border: "none",
                padding: "10px 18px",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              Login
            </button>
          </Link>

          <Link to="/register">
            <button
              style={{
                background: "#9333ea",
                color: "white",
                border: "none",
                padding: "10px 18px",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              Register
            </button>
          </Link>
        </div>
      </nav>

      {/* HERO */}

      <div
        style={{
          maxWidth: "1100px",
          margin: "100px auto",
          textAlign: "center",
          padding: "20px",
        }}
      >
        <h1
          style={{
            fontSize: "56px",
            color: "#6a0dad",
            marginBottom: "20px",
          }}
        >
          Connect Clients &
          Freelancers Seamlessly
        </h1>

        <p
          style={{
            fontSize: "20px",
            color: "#666",
            maxWidth: "700px",
            margin: "0 auto 40px",
          }}
        >
          TalentBridge helps clients post
          projects, hire skilled freelancers,
          collaborate through real-time chat,
          and manage contracts efficiently.
        </p>

        <Link to="/register">
          <button
            style={{
              background: "#6a0dad",
              color: "white",
              border: "none",
              padding: "15px 30px",
              fontSize: "18px",
              borderRadius: "12px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Get Started
          </button>
        </Link>
      </div>

      {/* FEATURES */}

      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px",
          padding: "20px",
        }}
      >
        <FeatureCard
          icon="📁"
          title="Project Management"
          desc="Create and manage projects easily."
        />

        <FeatureCard
          icon="💰"
          title="Bidding System"
          desc="Freelancers can submit competitive bids."
        />

        <FeatureCard
          icon="💬"
          title="Real-Time Chat"
          desc="Communicate instantly with clients and freelancers."
        />

        <FeatureCard
          icon="📄"
          title="Contracts & Deliverables"
          desc="Track contracts, milestones and submissions."
        />
      </div>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  desc,
}: {
  icon: string;
  title: string;
  desc: string;
}) {
  return (
    <div
      style={{
        background: "white",
        padding: "25px",
        borderRadius: "15px",
        textAlign: "center",
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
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

      <h3>{title}</h3>

      <p
        style={{
          color: "#666",
        }}
      >
        {desc}
      </p>
    </div>
  );
}

export default Home;