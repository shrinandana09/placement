const ChatBubble = ({ from, text }: { from: "bot" | "user"; text: string }) => {
  const isBot = from === "bot";
  return (
    <div style={{ display: "flex", justifyContent: isBot ? "flex-start" : "flex-end", margin: "6px 0" }}>
      <div style={{ maxWidth: "70%", background: isBot ? "#eef2ff" : "#dcfce7", padding: 10, borderRadius: 8 }}>
        {text}
      </div>
    </div>
  );
};

export default ChatBubble;
