import React, { useState } from "react";

export default function AlphabetsApp() {
  const [output, setOutput] = useState("");

  const letters = Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i));

  const handleKeyClick = (ch) => {
    setOutput((prev) => prev + ch);
  };

  const handleBackspace = () => {
    setOutput((prev) => prev.slice(0, -1));
  };

  const handleClear = () => setOutput("");

  return (
    <div style={styles.container}>
      <h1 style={styles.title}><b>Alphabet Buttons</b></h1>
      <p style={styles.subtitle}>Click letters (or use your keyboard) to build text.</p>

      <div className="output" style={styles.output} aria-live="polite">
        {output || <span style={styles.placeholder}>your text will appear here...</span>}
      </div>

      <div style={styles.keysGrid}>
        {letters.map((L) => (
          <button
            key={L}
            className="key"
            style={styles.key}
            onClick={() => handleKeyClick(L)}
            type="button"
            data-testid={`key-${L}`}
          >
            {L}
          </button>
        ))}

        <button
          className="key"
          style={{ ...styles.key, ...styles.backspace }}
          onClick={handleBackspace}
          type="button"
          data-testid="key-backspace"
        >
          Backspace
        </button>

        <button
          className="key"
          style={{ ...styles.key, ...styles.clear }}
          onClick={handleClear}
          type="button"
          data-testid="key-clear"
        >
          Clear
        </button>
      </div>

      {/* Accessible hint */}
      {/* <p style={styles.hint}>You can also type with your physical keyboard — letters append, Backspace removes last character.</p> */}
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "Inter, Arial, sans-serif",
    maxWidth: 720,
    margin: "36px auto",
    padding: 20,
    textAlign: "center",
  },
  title: { margin: 0, fontSize: 32 },
  subtitle: { marginTop: 6, color: "#555" },
  output: {
    marginTop: 18,
    minHeight: 56,
    border: "2px solid #ddd",
    borderRadius: 8,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "8px 12px",
    fontSize: 20,
    background: "#fafafa",
  },
  placeholder: { color: "#aaa" },
  keysGrid: {
    marginTop: 18,
    display: "grid",
    gridTemplateColumns: "repeat(7, 1fr)",
    gap: 10,
    alignItems: "stretch",
  },
  key: {
    padding: "12px 8px",
    fontSize: 16,
    borderRadius: 6,
    border: "1px solid #ccc",
    cursor: "pointer",
    background: "white",
    boxShadow: "0 1px 0 rgba(0,0,0,0.02)",
  },
  backspace: {
    gridColumn: "span 2",
    background: "#ffecec",
  },
  clear: {
    gridColumn: "span 2",
    background: "#eef6ff",
  },
  hint: { marginTop: 12, fontSize: 13, color: "#666" },
};
