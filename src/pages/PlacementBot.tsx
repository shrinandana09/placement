import { useState } from "react";
import Navbar from "../components/navbar";
import ChatBubble from "../components/ChatBubble";

const canned: Record<string, string> = {
  "what is cutoff": "Typical cutoff is 7.0 CGPA for core roles.",
  "interview date": "Interview dates are listed on the drive card.",
  "eligible branches": "CSE, IT, ECE, MCA are typically eligible.",
};

const PlacementBot = () => {
  const [messages, setMessages] = useState<{ from: "bot" | "user"; text: string }[]>([
    { from: "bot", text: "Hi! Ask me about drives, cutoffs, or interview dates." },
  ]);
  const [input, setInput] = useState("");

  const send = () => {
    if (!input.trim()) return;
    const text = input.trim();
    setMessages((m) => [...m, { from: "user", text }]);
    const key = text.toLowerCase();
    const reply = canned[key] || "I can help with eligibility, dates, and general guidance.";
    setTimeout(() => setMessages((m) => [...m, { from: "bot", text: reply }]), 300);
    setInput("");
  };

  return (
    <>
      <Navbar />
      <div className="page">
        <h2>PlacementBot</h2>
        <div className="card" style={{ height: 400, overflow: "auto" }}>
          {messages.map((msg, i) => (
            <ChatBubble key={i} from={msg.from} text={msg.text} />
          ))}
        </div>

        <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
          <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask something..." />
          <button onClick={send}>Send</button>
        </div>
      </div>
    </>
  );
};

export default PlacementBot;
