import { useState, useEffect } from "react";
import axios from "../api/axios";
import Navbar from "../components/Navbar";
import socket from "../socket";

function Chat() {
  const [messages, setMessages] = useState<any[]>([]);
  const [content, setContent] = useState("");

  const otherUserId = 2;

  useEffect(() => {
  fetchMessages();

  socket.on("receiveMessage", (message) => {
    setMessages((prev) => [...prev, message]);
  });

  return () => {
    socket.off("receiveMessage");
  };
}, []);

  const fetchMessages = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        `/messages/${otherUserId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessages(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const sendMessage = async () => {
    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "/messages",
        {
          receiverId: otherUserId,
          content,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      socket.emit("sendMessage", {
  receiverId: otherUserId,
  content,
});
      setContent("");

      fetchMessages();
    } catch (error) {
      console.error(error);
    }
  };

  return (<>
  <Navbar />

  <div
    style={{
      maxWidth: "900px",
      margin: "40px auto",
      background: "#fff",
      padding: "30px",
      borderRadius: "15px",
      boxShadow: "0 5px 20px rgba(0,0,0,0.1)",
    }}
  >
    <div
  style={{
    display: "flex",
    alignItems: "center",
    gap: "15px",
    marginBottom: "20px",
  }}
>
  <div
    style={{
      width: "55px",
      height: "55px",
      borderRadius: "50%",
      background: "#6a0dad",
      color: "white",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      fontSize: "22px",
    }}
  >
    👤
  </div>

  <div>
    <h2
      style={{
        margin: 0,
        color: "#6a0dad",
      }}
    >
      Freelancer Chat
    </h2>

    <p
      style={{
        margin: 0,
        color: "#666",
      }}
    >
      Real-Time Messaging
    </p>
  </div>
</div>

    <div
      style={{
        height: "450px",
        overflowY: "auto",
        border: "1px solid #ddd",
        borderRadius: "10px",
        padding: "15px",
        background: "#f9f9f9",
        marginBottom: "20px",
      }}
    >
      {messages.map((msg) => (
        <div
          key={msg.id}
          style={{
            display: "flex",
            justifyContent:
              msg.senderId ===
              JSON.parse(
                localStorage.getItem("user") || "{}"
              ).id
                ? "flex-end"
                : "flex-start",
            marginBottom: "12px",
          }}
        >
          <div
            style={{
              background:
                msg.senderId ===
                JSON.parse(
                  localStorage.getItem("user") || "{}"
                ).id
                  ? "#6a0dad"
                  : "#e5e5ea",
              color:
                msg.senderId ===
                JSON.parse(
                  localStorage.getItem("user") || "{}"
                ).id
                  ? "white"
                  : "black",
              padding: "10px 15px",
              borderRadius: "15px",
              maxWidth: "70%",
            }}
          >
            {msg.content}
          </div>
        </div>
      ))}
    </div>

    <div
      style={{
        display: "flex",
        gap: "10px",
      }}
    >
      <input
        type="text"
        value={content}
        onChange={(e) =>
          setContent(e.target.value)
        }
        placeholder="Type a message..."
        style={{
          flex: 1,
          padding: "12px",
          borderRadius: "10px",
          border: "1px solid #ddd",
        }}
      />

      <button
        onClick={sendMessage}
        style={{
          background: "#6a0dad",
          color: "white",
          border: "none",
          padding: "12px 25px",
          borderRadius: "10px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        Send 🚀
      </button>
    </div>
  </div>
</>
  );
}

export default Chat;