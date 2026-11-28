
import React, { useState } from "react";
import { createRoot } from "react-dom/client";

function App() {
  const [message, setMessage] = useState("");

  const agents = [
    ["🎵", "Music Agent", "गाणी तयार करा"],
    ["📝", "Letter Agent", "सरकारी पत्रे लिहा"],
    ["📊", "Excel Agent", "Excel आणि Data Analysis"],
    ["📄", "PDF Agent", "PDF तयार करा"],
    ["📽️", "PPT Agent", "Presentation तयार करा"],
    ["🎬", "Video Agent", "Video Editing"],
    ["🎨", "Design Agent", "Logo आणि Product Design"],
    ["🌐", "Website Agent", "Website तयार करा"],
    ["🎮", "Game Agent", "नवीन Game तयार करा"],
    ["📱", "Instagram Agent", "Social Media Posts"],
    ["🧾", "GST Agent", "GST Calculation"],
    ["💻", "Coding Agent", "Software Development"]
  ];

  return (
    <div style={{
      minHeight: "100vh",
      background: "#071426",
      color: "white",
      fontFamily: "Arial",
      padding: "20px"
    }}>
      <header style={{textAlign:"center", padding:"25px 0"}}>
        <div style={{fontSize:"42px"}}>🧠</div>
        <h1 style={{color:"#42b7ff", margin:"8px 0"}}>
          NIRANJAN SUPER AI
        </h1>
        <p>One App. All AI Agents.</p>
        <p style={{color:"#9bb4ce"}}>
          तुमचा Personal AI Assistant
        </p>
      </header>

      <section style={{
        background:"#122a45",
        padding:"20px",
        borderRadius:"16px",
        marginBottom:"25px"
      }}>
        <h2>🤖 Master AI Manager</h2>
        <p>तुम्हाला कोणते काम करायचे आहे?</p>
        <textarea
          value={message}
          onChange={e => setMessage(e.target.value)}
          placeholder="मराठीत तुमचे काम लिहा..."
          style={{
            width:"100%",
            height:"90px",
            padding:"12px",
            boxSizing:"border-box",
            borderRadius:"10px",
            fontSize:"16px"
          }}
        />
        <button
          onClick={() => alert("तुमची सूचना: " + message)}
          style={{
            width:"100%",
            padding:"14px",
            marginTop:"12px",
            background:"#1689e8",
            color:"white",
            border:0,
            borderRadius:"10px",
            fontSize:"16px"
          }}
        >
          🚀 काम सुरू करा
        </button>
      </section>

      <h2>⚡ माझे AI Agents</h2>

      <div style={{
        display:"grid",
        gridTemplateColumns:"repeat(2, minmax(0, 1fr))",
        gap:"12px"
      }}>
        {agents.map((agent, index) => (
          <div key={index} style={{
            background:"#122a45",
            padding:"16px 10px",
            borderRadius:"13px",
            textAlign:"center"
          }}>
            <div style={{fontSize:"30px"}}>{agent[0]}</div>
            <h3 style={{fontSize:"15px"}}>{agent[1]}</h3>
            <p style={{fontSize:"12px", color:"#b4c8dd"}}>
              {agent[2]}
            </p>
          </div>
        ))}
      </div>

      <footer style={{
        textAlign:"center",
        marginTop:"35px",
        color:"#9bb4ce"
      }}>
        NIRANJAN SUPER AI © 2026
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
