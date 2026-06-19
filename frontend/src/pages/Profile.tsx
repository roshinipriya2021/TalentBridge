import { useEffect, useState } from "react";
import axios from "../api/axios";
import Navbar from "../components/Navbar";

function Profile() {
  const [profile, setProfile] = useState({
    bio: "",
    skills: "",
    experience: "",
    portfolio: "",
  });

  const [user, setUser] = useState({
    name: "",
    email: "",
    role: "",
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get("/profile", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setUser({
        name: res.data.name || "",
        email: res.data.email || "",
        role: res.data.role || "",
      });

      setProfile({
        bio: res.data.bio || "",
        skills: res.data.skills || "",
        experience: res.data.experience || "",
        portfolio: res.data.portfolio || "",
      });
    } catch (error) {
      console.error(error);
    }
  };

  const saveProfile = async () => {
    try {
      const token = localStorage.getItem("token");

      await axios.put(
        "/profile",
        profile,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("✅ Profile Updated Successfully!");
    } catch (error) {
      console.error(error);
      alert("❌ Failed to update profile");
    }
  };

  return (
    <>
      <Navbar />

      <div
        style={{
          minHeight: "100vh",
          background: "#f5f3ff",
          padding: "40px 20px",
        }}
      >
        <div
          style={{
            maxWidth: "1000px",
            margin: "0 auto",
          }}
        >
          {/* HEADER CARD */}

          <div
            style={{
              background:
                "linear-gradient(135deg,#6a0dad,#8e24aa)",
              color: "white",
              borderRadius: "20px",
              padding: "40px",
              textAlign: "center",
              boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
              marginBottom: "30px",
            }}
          >
            <div
              style={{
                width: "120px",
                height: "120px",
                borderRadius: "50%",
                background: "white",
                margin: "0 auto 20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "60px",
              }}
            >
              👩‍💻
            </div>

            <h1>{user.name}</h1>

            <p
              style={{
                fontSize: "18px",
                opacity: 0.9,
              }}
            >
              {user.role}
            </p>

            <p>{user.email}</p>
          </div>

          {/* PROFILE FORM */}

          <div
            style={{
              background: "white",
              borderRadius: "20px",
              padding: "35px",
              boxShadow: "0 5px 20px rgba(0,0,0,0.08)",
            }}
          >
            <h2
              style={{
                color: "#6a0dad",
                marginBottom: "25px",
              }}
            >
              ✏️ Edit Profile
            </h2>

            <label>
              <strong>📝 Bio</strong>
            </label>

            <textarea
              value={profile.bio}
              onChange={(e) =>
                setProfile({
                  ...profile,
                  bio: e.target.value,
                })
              }
              placeholder="Tell clients about yourself..."
              style={{
                width: "100%",
                height: "120px",
                padding: "15px",
                marginTop: "10px",
                marginBottom: "20px",
                borderRadius: "12px",
                border: "1px solid #ddd",
              }}
            />

            <label>
              <strong>💻 Skills</strong>
            </label>

            <input
              type="text"
              value={profile.skills}
              onChange={(e) =>
                setProfile({
                  ...profile,
                  skills: e.target.value,
                })
              }
              placeholder="React, Node.js, TypeScript"
              style={{
                width: "100%",
                padding: "15px",
                marginTop: "10px",
                marginBottom: "20px",
                borderRadius: "12px",
                border: "1px solid #ddd",
              }}
            />

            {/* SKILL TAGS */}

            {profile.skills && (
              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  flexWrap: "wrap",
                  marginBottom: "25px",
                }}
              >
                {profile.skills
                  .split(",")
                  .map((skill, index) => (
                    <span
                      key={index}
                      style={{
                        background: "#ede7f6",
                        color: "#6a0dad",
                        padding: "8px 14px",
                        borderRadius: "20px",
                        fontWeight: "bold",
                      }}
                    >
                      {skill.trim()}
                    </span>
                  ))}
              </div>
            )}

            <label>
              <strong>🏆 Experience</strong>
            </label>

            <input
              type="text"
              value={profile.experience}
              onChange={(e) =>
                setProfile({
                  ...profile,
                  experience: e.target.value,
                })
              }
              placeholder="2 Years"
              style={{
                width: "100%",
                padding: "15px",
                marginTop: "10px",
                marginBottom: "20px",
                borderRadius: "12px",
                border: "1px solid #ddd",
              }}
            />

            <label>
              <strong>🔗 Portfolio</strong>
            </label>

            <input
              type="text"
              value={profile.portfolio}
              onChange={(e) =>
                setProfile({
                  ...profile,
                  portfolio: e.target.value,
                })
              }
              placeholder="https://github.com/username"
              style={{
                width: "100%",
                padding: "15px",
                marginTop: "10px",
                marginBottom: "25px",
                borderRadius: "12px",
                border: "1px solid #ddd",
              }}
            />

            {profile.portfolio && (
              <div
                style={{
                  background: "#f8f8ff",
                  padding: "20px",
                  borderRadius: "12px",
                  marginBottom: "25px",
                }}
              >
                <h3>🌐 Portfolio Link</h3>

                <a
                  href={profile.portfolio}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    color: "#6a0dad",
                    fontWeight: "bold",
                  }}
                >
                  {profile.portfolio}
                </a>
              </div>
            )}

            <button
              onClick={saveProfile}
              style={{
                background: "#6a0dad",
                color: "white",
                border: "none",
                padding: "14px 30px",
                borderRadius: "12px",
                cursor: "pointer",
                fontWeight: "bold",
                fontSize: "16px",
              }}
            >
              💾 Save Profile
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Profile;