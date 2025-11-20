import React from "react";
import { activities } from "../data";
import Avatar from "./Avatar";

function RecentActivity() {
  return (
    <div className="activity-card section-container">
      <h3 className="section-title">Recent Activities</h3>

      {activities.map((a, i) => (
        <div key={i} className="activity-card">
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <Avatar src={a.avatar} />
            <strong>{a.user}</strong>
          </div>

          <p>{a.message}</p>
          <small>{a.time}</small>
        </div>
      ))}
    </div>
  );
}

export default RecentActivity;
