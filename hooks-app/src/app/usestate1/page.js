"use client"; 
import { useState } from "react"; 


export default function UStatePage1() { 


const [text, setText] = useState("");

  return (
    <div>
      <h1>Text Input Example</h1>


      <input 
        type="text" 
        value={text} 
        onChange={(e) => setText(e.target.value)} 
        placeholder="Type something..." 
      />

      <p>You typed: {text}</p>
    </div>
  );
}
