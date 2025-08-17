import React, { useState, useRef, useEffect } from "react";
import "./ChatBotWidget.css";

// Custom SVG glowing smiley avatar!
const BOT_AVATAR_SVG = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="#4a90e2"
    viewBox="0 0 32 32"
    width="38"
    height="38"
  >
    <circle cx="16" cy="16" r="15" fill="#eaf4ff" />
    <ellipse cx="12" cy="14" rx="2" ry="2.2" fill="#377cfa"/>
    <ellipse cx="20" cy="14" rx="2" ry="2.2" fill="#377cfa"/>
    <path d="M12 21c2 2 6 2 8 0" stroke="#377cfa" strokeWidth="2" fill="none" strokeLinecap="round"/>
  </svg>
);

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning!";
  if (hour < 18) return "Good afternoon!";
  return "Good evening!";
}
const INTRO = "I'm Abhishek Salotagi — Full Stack Developer focused on JavaScript, MERN stack, Python Django, and AI automation. Ask me anything!";

export default function ChatBotWidget({ open, onClose }) {
  const [input, setInput] = useState("");
  const [chat, setChat] = useState(() => [
    {
      from: "bot",
      text: `${getGreeting()} 👋\n${INTRO}`,
      voice: true,
    },
  ]);
  const messagesEndRef = useRef(null);

  // Text-to-speech
  const speak = (text) => {
    const synth = window.speechSynthesis;
    if (!synth) return;
    const utter = new window.SpeechSynthesisUtterance(text);
    utter.rate = 1;
    utter.pitch = 1;
    utter.lang = "en-US";
    synth.cancel();
    synth.speak(utter);
  };

  // Scroll to newest message
  useEffect(() => {
    if (messagesEndRef.current)
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
  }, [chat, open]);

  useEffect(() => {
    if (!open) return;
    const lastMsg = chat[chat.length - 1];
    if (lastMsg?.from === "bot" && lastMsg.voice) speak(lastMsg.text);
  }, [chat, open]);

  // Handle bot reply
  const handleBotAnswer = (q) => {
    let answer;
    const lower = q.trim().toLowerCase();
    if (lower.includes("hello") || lower.includes("hi")) {
      answer = `${getGreeting()} How can I assist you today?`;
    } else if (lower.includes("about") || lower.includes("yourself")) {
      answer = "I'm Abhishek, a developer skilled in React, Node.js, Django, AI automations, and scalable web projects.";
    } else if (lower.includes("project")) {
      answer = "I build things like AI Resume Classifiers, Smart Garbage Bin Monitors, and more.";
    } else if (lower.includes("contact")) {
      answer = "Connect with me via the Contact page or LinkedIn. Need a direct link?";
    } else {
      answer = "I'm here to help with any queries about my skills, projects, or how I can help you!";
    }
    setChat((old) => [...old, { from: "bot", text: answer, voice: true }]);
  };

  // Handle submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setChat((old) => [...old, { from: "user", text: input }]);
    setTimeout(() => handleBotAnswer(input), 450);
    setInput("");
  };

  // Mic (voice input)
  const handleVoiceInput = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return alert("Voice input not supported.");
    const rec = new SpeechRecognition();
    rec.lang = "en-US";
    rec.start();
    rec.onresult = (event) => setInput(event.results[0].transcript);
  };

  if (!open) return null;

  return (
    <div className="chatbot-widget">
      <header className="chatbot-header">
        <div className="chatbot-avatar">{BOT_AVATAR_SVG}</div>
        <div className="chatbot-title">Chat with Abhishek AI</div>
        <button onClick={onClose} aria-label="Close chatbot" className="chatbot-close">
          &#10005;
        </button>
      </header>
      <div className="chatbot-messages" role="log" aria-live="polite">
        {chat.map((msg, i) => (
          <div key={i} className={`chatbot-message ${msg.from}`}>
            {msg.from === "bot" && <div className="msg-avatar">{BOT_AVATAR_SVG}</div>}
            <div className="msg-text">{msg.text}</div>
            {msg.from === "bot" && (
              <button className="voice-btn" aria-label="Read aloud" onClick={() => speak(msg.text)}>
                🔊
              </button>
            )}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      <form className="chatbot-input-area" onSubmit={handleSubmit}>
        <button
          type="button"
          className="mic-btn"
          aria-label="Voice input"
          title="Speak"
          onClick={handleVoiceInput}
        >
          🎤
        </button>
        <input
          className="chatbot-input"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          autoFocus
        />
        <button type="submit" className="send-btn" aria-label="Send">
          ➤
        </button>
      </form>
    </div>
  );
}
