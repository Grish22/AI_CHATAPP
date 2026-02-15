import React, { useState } from "react";
import axios from "axios";

function App() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const response = await axios.post(
      "http://localhost:5000/chat",
      { message: input }
    );

    setMessages([
      ...messages,
      { user: input, bot: response.data.reply }
    ]);

    setInput("");
  };

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h2>GenAI Chat App</h2>

      <div style={{ marginBottom: "20px" }}>
        {messages.map((msg, i) => (
          <div key={i}>
            <p><b>You:</b> {msg.user}</p>
            <p><b>AI:</b> {msg.bot}</p>
          </div>
        ))}
      </div>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{ width: "300px", padding: "8px" }}
      />
      <button onClick={sendMessage} style={{ marginLeft: "10px" }}>
        Send
      </button>
    </div>
  );
}

export default App;

