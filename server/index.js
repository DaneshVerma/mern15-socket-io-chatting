const express = require("express")
const { Server } = require("socket.io")
const { createServer } = require("http")

const port = 3000
const app = express()


const server = createServer(app)
const io = new Server(server, {
    cors: {
        origin :"*"
    }
})


io.on("connection",  (socket) => {
    console.log("user connected", socket.id);
    socket.on("message", (data) => {
        console.log(data);
        socket.emit("reply", "bol bhai")
    })


})

app.get("/", (req, res) => {
    res.send("Hello from server")
})


server.listen(port, () => {
    console.log("server is running on port", port);
})