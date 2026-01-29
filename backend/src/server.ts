import "dotenv/config";
import http from "http";
import { Server } from "socket.io";
import app from "./app.js";
import setupSockets from "./sockets/index.js";

const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" }
});

setupSockets(io);

const PORT = process.env.PORT || 4000

app.listen(PORT,()=>{
    console.log("listening on port",PORT);
    
})