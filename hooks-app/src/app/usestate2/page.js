"use client";

import { useState } from "react";

export default function ToggleExample() {
  const [isVisible, setIsVisible] = useState(true);

  return (
    <div>
      <h1>Toggle Example</h1>

      <button onClick={() => setIsVisible(!isVisible)}>
        {isVisible ? "Hide" : "Show"} Message
      </button>

      {isVisible && <p>Hello! You can hide or show me.</p>}
    </div>
  );
}
