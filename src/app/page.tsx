"use client";

import { useState } from "react";

export default function Home() {
  const [score, setScore] = useState(0);

  return (
    <div style={{ textAlign: "center", padding: "40px" }}>
      <h1>🎯 Click Game</h1>

      <h2>Score: {score}</h2>

      <button
        onClick={() => setScore(score + 1)}
        style={{ padding: "10px", margin: "10px" }}
      >
        Click Me
      </button>

      <button
        onClick={() => setScore(0)}
        style={{ padding: "10px", margin: "10px" }}
      >
        Reset
      </button>
    </div>
  );
}