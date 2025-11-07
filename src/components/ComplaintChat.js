// components/ComplaintChat.js
import React, { useState } from "react";

const ComplaintChat = ({ role }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  // إرسال رسالة جديدة (محليًا)
  const sendMessage = () => {
    if (!input.trim()) return;

    const newMsg = {
      sender: role === "admin" ? "customerservice" : "user",
      message: input,
      created_at: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, newMsg]);
    setInput("");
  };

  return (
    <div
      className="border p-3 rounded bg-white"
      style={{ height: "500px", display: "flex", flexDirection: "column" }}
    >
      <h5>💬 Chat</h5>

      <div
        className="flex-grow-1 overflow-auto mb-3"
        style={{ maxHeight: "400px" }}
      >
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
