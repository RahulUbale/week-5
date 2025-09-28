"use client";
import { useState } from "react";

export default function LikeButtonPage() {
  // State to track if the user liked or not
  const [liked, setLiked] = useState(false);

  const [color, setColor] = useState("red");

  return (
    <div>

      <div>
      <h1>Like Button Example</h1>

      {/* Button text changes depending on state */}
      <button onClick={() => setLiked(!liked)}>
        {liked ? "Unlike" : "Like"}
      </button>

      {/* Feedback message */}
      <p>{liked ? "You liked this post!" : "You haven’t liked it yet."}</p>
    </div>

        <div>
      <h1>Color Picker Example</h1>

      {/* Dropdown to select color */}
      <select value={color} onChange={(e) => setColor(e.target.value)}>
        <option value="red">Red</option>
        <option value="blue">Blue</option>
        <option value="green">Green</option>
        <option value="orange">Orange</option>
      </select>

      {/* Display selected color */}
      <p style={{ color: color }}>You selected: {color}</p>
    </div>

    </div>

    
  );
}
