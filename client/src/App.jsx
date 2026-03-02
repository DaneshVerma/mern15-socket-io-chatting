import { useMemo } from "react";
import { useEffect, useState } from "react";
import { io } from "socket.io-client";

const App = () => {
  const socket = useMemo(() => io("http://localhost:3000"), []);
  const [message, setMessage] = useState("");
  const [room, setRoom] = useState(""); // for room form
  const [reciver, setReciver] = useState(""); // for private message form
  const [groupMsg, setGroupMsg] = useState(""); // for group message form
  const [groupRoom, setGroupRoom] = useState(""); // for group message form

  useEffect(() => {
    socket.on("connect", () => {
      console.log("connected", socket.id);
    });

    socket.on("message", (msg) => {
      console.log("message from server ->", msg);
    });

    socket.on("group-msg", (msg) => {
      console.log("group message from server ->", msg);
    });

    socket;
  }, [socket]);

  function handlePvtMsgSubmit(e) {
    e.preventDefault();
    socket.emit("message", { reciver, message });
    setMessage("");
  }

  function handleJoinSubmit(e) {
    e.preventDefault();
    console.log("joining room -->" + room);
    socket.emit("join", room);
    setReciver(room);
  }

  function handleGroupMsgSubmit(e) {
    e.preventDefault();
    socket.emit("group-message", { groupRoom, groupMsg });
    setGroupMsg("");
  }

  return (
    <div>
      <p>for joining a room</p>
      <form onSubmit={handleJoinSubmit}>
        <input
          value={room}
          onChange={(e) => setRoom(e.target.value)}
          type='text'
        />
        <button>Join</button>
      </form>
      <p>for sending private message</p>
      <form onSubmit={handlePvtMsgSubmit}>
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          type='text'
          placeholder='bol kya bolna hai'
        />
        <input
          type='text'
          value={reciver}
          placeholder='kisko bhejega'
          onChange={(e) => setReciver(e.target.value)}
        />
        <button type='submit'>Send</button>
      </form>

      <p>sending group message</p>
      <form onSubmit={handleGroupMsgSubmit}>
        <input
          type='text'
          value={groupMsg}
          onChange={(e) => setGroupMsg(e.target.value)}
          placeholder='message'
        />
        <input
          type='text'
          value={groupRoom}
          onChange={(e) => setGroupRoom(e.target.value)}
          placeholder='room name'
        />
        <button>Send</button>
      </form>
    </div>
  );
};

export default App;
