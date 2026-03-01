import React, { useEffect, useState } from "react";
import { io } from "socket.io-client";

const App = () => {
  const socket = io("http://localhost:3000");
  const [message, setMessage] = useState("");

  useEffect(() => {
    socket.on("connect", () => {
      console.log("connected");
    });
  }, [socket]);

  function handleSubmit(e) {
    e.preventDefault();
    socket.emit("message", message);
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          type='text'
        />
        <button type='submit'>Send</button>
      </form>
    </div>
  );
};

export default App;
