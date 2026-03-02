const { createServer } = require("http")
const express = require("express")
const { Server } = require("socket.io")
const { log } = require("console")

const port = 3000
const app = express()


const server = createServer(app)
const io = new Server(server, {
    cors: {
        origin: "*",
    }
})

io.on("connection", (socket) => {
    console.log("user connected", socket.id);

    socket.on("message", ({ reciver, message }) => {

        console.log("message received ->", message, "reciver ->", reciver);
        socket.to(reciver).emit("message", message, reciver);
    })

    socket.on("join", (room) => {
        socket.join(room);
        io.to(room).emit("message", `a new user has joined the room ${room} with id ${socket.id}`, room);

    })

    socket.on("group-message", ({ groupRoom, groupMsg }) => {
        console.log("group message received ->", groupMsg, "groupRoom ->", groupRoom);

        io.to(groupRoom).emit("group-msg", { groupMsg, groupRoom });
    })

})

app.get("/", (req, res) => {
    res.send("Hello from server")
})


server.listen(port, () => {
    console.log("server is running on port", port);
})