import React from "react";
import { rooms } from "../data";
import Avatar from "./Avatar";

function RoomList({ search }) {
  const filteredRooms = rooms.filter((r) =>
    r.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <h2>Rooms</h2>

      {filteredRooms.map((room) => (
        <div key={room.id} className="room-card">
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <Avatar src={room.avatar} />
            <strong>@{room.host}</strong>
          </div>

          <h2>{room.title}</h2>
          <p>{room.members} Joined</p>
          <small>{room.tag} • {room.time}</small>
        </div>
      ))}
    </>
  );
}

export default RoomList;
