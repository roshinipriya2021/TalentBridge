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

  return (
    <>
      <Navbar />

      <div style={{ padding: "30px" }}>
        <h1>💬 Chat</h1>

        <div
          style={{
            border: "1px solid #ddd",
            padding: "20px",
            height: "400px",
            overflowY: "scroll",
            marginBottom: "20px",
          }}
        >
          {messages.map((msg) => (
            <div key={msg.id}>
              <p>{msg.content}</p>
            </div>
          ))}
        </div>

        <input
          type="text"
          value={content}
          onChange={(e) =>
            setContent(e.target.value)
          }
          placeholder="Type message..."
        />

        <button
          onClick={sendMessage}
          style={{
            marginLeft: "10px",
          }}
        >
          Send
        </button>
      </div>
    </>
  );
}

export default Chat;