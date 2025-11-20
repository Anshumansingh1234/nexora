import React from "react";
import { topics } from "../data";

function Sidebar() {
  return (
    <div className="sidebar">
      <h3>BROWSE TOPICS</h3>

      {topics.map((t, i) => (
        <div key={i} className="topic">
          <span>{t}</span>
          <button className="follow-btn">Follow</button>
        </div>
      ))}
    </div>
  );
}

export default Sidebar;
