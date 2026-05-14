import { useState } from "react";

const ChatbotPanel = ({ onAsk, simulationId, comparisonIds }) => {
  const [messages, setMessages] = useState([
    {
      sender: "assistant",
      text: "Hello. I can interpret your simulation and comparison results in detail."
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const send = async () => {
    if (!input.trim() || loading) return;

    const current = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { sender: "user", text: current }]);
    setLoading(true);

    try {
      const reply = await onAsk({
        message: current,
        simulationId,
        comparisonIds
      });
      setMessages((prev) => [...prev, { sender: "assistant", text: reply }]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          sender: "assistant",
          text: error?.response?.data?.message || "Unable to generate a response right now."
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chatbot-wrap">
      <div className="chatbot-messages">
        {messages.map((message, idx) => (
          <div key={`${message.sender}-${idx}`} className={`chat-bubble ${message.sender === "user" ? "chat-bubble--user" : ""}`}>
            <span>{message.text}</span>
          </div>
        ))}
      </div>
      <div className="chatbot-input-row">
        <input
          placeholder="Ask for interpretation insights..."
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") send();
          }}
        />
        <button className="btn btn-primary" onClick={send} disabled={loading}>
          {loading ? "..." : "Send"}
        </button>
      </div>
    </div>
  );
};

export default ChatbotPanel;
