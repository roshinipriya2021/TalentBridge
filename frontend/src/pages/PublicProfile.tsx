import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "../api/axios";
import Navbar from "../components/Navbar";

function PublicProfile() {
  const { id } = useParams();

  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      const res = await axios.get(
        `/profile/user/${id}`
      );

      setUser(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  if (!user) {
    return <h2>Loading...</h2>;
  }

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
            maxWidth: "900px",
            margin: "0 auto",
          }}
        >
          <div
            style={{
              background:
                "linear-gradient(135deg,#6a0dad,#9333ea)",
              color: "white",
              padding: "40px",
              borderRadius: "20px",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontSize: "80px",
              }}
            >
              👩‍💻
            </div>

            <h1>{user.name}</h1>

            <p>{user.role}</p>
          </div>

          <div
            style={{
              background: "white",
              padding: "30px",
              marginTop: "25px",
              borderRadius: "20px",
            }}
          >
            <h2>📝 Bio</h2>

            <p>{user.bio || "No bio added."}</p>

            <h2>💻 Skills</h2>

            <div
              style={{
                display: "flex",
                gap: "10px",
                flexWrap: "wrap",
              }}
            >
              {(user.skills || "")
                .split(",")
                .filter(Boolean)
                .map(
                  (
                    skill: string,
                    index: number
                  ) => (
                    <span
                      key={index}
                      style={{
                        background:
                          "#ede9fe",
                        color:
                          "#6a0dad",
                        padding:
                          "8px 14px",
                        borderRadius:
                          "20px",
                      }}
                    >
                      {skill.trim()}
                    </span>
                  )
                )}
            </div>

            <h2
              style={{
                marginTop: "25px",
              }}
            >
              🏆 Experience
            </h2>

            <p>
              {user.experience ||
                "No experience added."}
            </p>

            <h2
              style={{
                marginTop: "25px",
              }}
            >
              🌐 Portfolio
            </h2>

            {user.portfolio ? (
              <a
                href={user.portfolio}
                target="_blank"
                rel="noreferrer"
              >
                {user.portfolio}
              </a>
            ) : (
              <p>No portfolio added.</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default PublicProfile;