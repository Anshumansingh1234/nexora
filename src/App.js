import React, { useState } from "react";
import "./App.css";

import Sidebar from "./components/Sidebar";
import RoomList from "./components/RoomList";
import TopHosts from "./components/TopHosts";
import RecentActivity from "./components/RecentActivity";

function App() {
  const [search, setSearch] = useState("");

  return (
    <div className="app-container">
      {/* LEFT SIDEBAR */}
      <Sidebar />

      {/* MAIN CONTENT */}
      <div className="main-content">
        <div className="header">
          <input
            className="search-box"
            placeholder="Search for rooms"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="create-btn">+ Create Room</button>
        </div>

        <RoomList search={search} />
      </div>

      {/* RIGHT SIDEBAR */}
      <div className="right-bar">
        <TopHosts />
        <RecentActivity />
      </div>
    </div>
  );
}

export default App;
