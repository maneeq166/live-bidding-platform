import { Server } from "socket.io";
import { prisma } from "../lib/prisma.js";

export function startAuctionCloser(io: Server) {
  setInterval(async () => {
    const expired = await prisma.auctionItem.findMany({
      where: { endsAt: { lte: new Date() } }
    });

    for (const item of expired) {
      io.emit("AUCTION_ENDED", {
        itemId: item.id,
        winnerId: item.highestBidderId,
        finalPrice: item.currentBid
      });
    }
  }, 2000);
}
