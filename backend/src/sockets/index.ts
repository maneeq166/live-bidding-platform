import { Server, Socket } from "socket.io";
import auctionSocket from "../modules/auction/auction.socket.js";
import { startAuctionCloser } from "../jobs/auctionCloser.job.js";

export default function setupSockets(io: Server) {
  startAuctionCloser(io);
  io.on("connection", (socket: Socket) => {
    socket.emit("SERVER_TIME", Date.now());
    auctionSocket(io, socket);
  });
}