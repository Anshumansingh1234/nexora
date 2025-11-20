import React from "react";
import { hosts } from "../data";
import Avatar from "./Avatar";

function TopHosts() {
  return (
    <div className="host-card section-container">
      <h3 className="section-title">Top Hosts</h3>

      {hosts.map((h, i) => (
        <div key={i} className="topic">
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <Avatar src={h.avatar} />
            {h.name}
          </div>
          <button className="follow-btn">Follow</button>
        </div>
      ))}
    </div>
  );
}

export default TopHosts;
