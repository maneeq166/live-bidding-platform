import { Server, Socket } from "socket.io";
import { buyOneAuctionItem } from "./auction.service.js";

export default function auctionSocket(io: Server, socket: Socket) {
  socket.on("BID_PLACED", async ({auctionItemid,userId,currentBidding}) => {
    try {
      const updatedItem = await buyOneAuctionItem(auctionItemid,userId,currentBidding);

      io.emit("UPDATE_BID", {
        itemId: updatedItem.data?.id,
        currentBid: updatedItem.data?.currentBid,
        highestBidderId: updatedItem.data?.highestBidderId
      });

    } catch (err) {
      socket.emit("OUTBID", {
        itemId: auctionItemid,
        message: "Outbid or auction ended"
      });
    }
  });
}
