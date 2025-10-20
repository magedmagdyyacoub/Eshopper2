// components/ComplaintChat.js
import React, { useEffect, useState } from "react";
import io from "socket.io-client";
import axios from "axios";

const socket = io("http://localhost:5000");

const ComplaintChat = ({ complaintId, role }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  // ✅ جلب الرسائل القديمة
  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/complaints/${complaintId}/messages`
        );
        setMessages(res.data);
      } catch (err) {
        console.error("Error fetching messages:", err);
      }
    };

    fetchMessages();

    // ✅ الانضمام لغرفة الشكوى
    socket.emit("joinComplaint", complaintId);

    // ✅ استقبال رسائل جديدة
    socket.on("newMessage", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => {
      socket.off("newMessage");
    };
  }, [complaintId]);

  // ✅ إرسال رسالة جديدة
  const sendMessage = async () => {
    if (!input.trim()) return;

    const newMsg = {
      complaint_id: complaintId,
      sender: role === "admin" ? "customerservice" : "user",
      message: input,
    };

    try {
      // 1️⃣ احفظ في الـ DB
      const res = await axios.post(
        `http://localhost:5000/api/complaints/${complaintId}/messages`,
        newMsg
      );

      // 2️⃣ ابعثها عبر Socket.io
      socket.emit("sendMessage", res.data);

      setInput("");
    } catch (err) {
      console.error("Error sending message:", err);
    }
  };

  return (
    <div className="border p-3 rounded bg-white" style={{ height: "500px", display: "flex", flexDirection: "column" }}>
      <h5>💬 Chat</h5>

      <div className="flex-grow-1 overflow-auto mb-3" style={{ maxHeight: "400px" }}>
        {messages.length === 0 ? (
          <p className="text-muted">No messages yet</p>
        ) : (
          messages.map((msg, idx) => (
            <div
              key={idx}
              className={`p-2 my-1 rounded ${
                msg.sender === "customerservice"
                  ? "bg-primary text-white text-end"
                  : "bg-light text-dark text-start"
              }`}
            >
              <strong>
                {msg.sender === "customerservice" ? "Support" : "User"}:
              </strong>{" "}
              {msg.message}
              <br />
              <small className="text-muted">
                {new Date(msg.created_at).toLocaleTimeString()}
              </small>
            </div>
          ))
        )}
      </div>

      {/* ✅ إدخال رسالة جديدة */}
      <div className="input-group">
        <input
          type="text"
          className="form-control"
          placeholder="Type your message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button className="btn btn-success" onClick={sendMessage}>
          Send
        </button>
      </div>
    </div>
  );
};

export default ComplaintChat;
