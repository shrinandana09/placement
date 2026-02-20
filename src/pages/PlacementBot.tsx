import { useState } from "react";
import Navbar from "../components/navbar";

type Message = {
  sender: "user" | "bot";
  text: string;
};

type QA = {
  keyword: string;
  answer: string;
};

const botKnowledge: QA[] = [
  {
    keyword: "cutoff",
    answer: "The cutoff is 7.0 CGPA with no active backlogs.",
  },
  {
    keyword: "interview",
    answer: "Interview details will be shared via official email.",
  },
  {
    keyword: "venue",
    answer: "The interview venue has not been changed.",
  },
  {
    keyword: "branches",
    answer: "Eligible branches are CSE, IT, and MCA.",
  },
  {
    keyword: "round",
    answer: "There are 3 rounds: Aptitude, Technical, and HR.",
  },
];

const PlacementBot = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg: Message = { sender: "user", text: input };

    const match = botKnowledge.find((qa) =>
      input.toLowerCase().includes(qa.keyword)
    );

    const botMsg: Message = {
      sender: "bot",
      text: match
        ? match.answer
        : "Please contact the TPO office for further clarification.",
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  return (
    <>
      <Navbar />

      <div className="page" style={{ maxWidth: "700px", margin: "auto" }}>
        <h2>PlacementBot</h2>
        <p>24/7 Virtual Career Assistant</p>

        <div
          style={{
            border: "1px solid #ddd",
            borderRadius: "8px",
            padding: "10px",
            height: "320px",
            overflowY: "auto",
            marginBottom: "12px",
            background: "#fff",
          }}
        >
          {messages.map((msg, index) => (
            <div
              key={index}
              style={{
                textAlign: msg.sender === "user" ? "right" : "left",
                marginBottom: "8px",
              }}
            >
              <span
                style={{
                  display: "inline-block",
                  padding: "8px 12px",
                  borderRadius: "14px",
                  background:
                    msg.sender === "user" ? "#4f46e5" : "#e5e7eb",
                  color: msg.sender === "user" ? "white" : "black",
                }}
              >
                {msg.text}
              </span>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", gap: "8px" }}>
          <input
            type="text"
            placeholder="Ask about cutoff, interview, venue..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            style={{ flex: 1 }}
          />
          <button onClick={handleSend}>Send</button>
        </div>

        <br />

        {/* Quick Questions */}
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          {["Cutoff?", "Interview date?", "Venue?", "Eligible branches?"].map(
            (q) => (
              <button key={q} onClick={() => setInput(q)}>
                {q}
              </button>
            )
          )}
        </div>
      </div>
    </>
  );
};

export default PlacementBot;