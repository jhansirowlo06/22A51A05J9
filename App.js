import React, { useState } from "react";

function App() {
  const [input, setInput] = useState("");
  const [shortLink, setShortLink] = useState("");

  const createShortLink = () => {
    if (!input.trim()) {
      alert("Please enter a valid URL");
      return;
    }
    // Simple random short link (demo only)
    const random = Math.random().toString(36).slice(2, 7);
    setShortLink("https://myshort.link/" + random);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "60px", fontFamily: "Arial" }}>
      <h1>URL Shortener</h1>

      <input
        type="text"
        placeholder="Paste your link here..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{
          padding: "10px",
          width: "320px",
          border: "1px solid #ccc",
          borderRadius: "5px",
        }}
      />

      <br /><br />

      <button
        onClick={createShortLink}
        style={{
          padding: "10px 20px",
          background: "#4a47a3",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Generate
      </button>

      {shortLink && (
        <div style={{ marginTop: "25px" }}>
          <p>Here’s your short link:</p>
          <a href={input} target="_blank" rel="noreferrer">
            {shortLink}
          </a>
        </div>
      )}
    </div>
  );
}

export default App;