-- CreateTable
CREATE TABLE "AuctionItem" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "startingPrice" INTEGER NOT NULL,
    "currentBid" INTEGER NOT NULL,
    "highestBidderId" TEXT,
    "endsAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AuctionItem_pkey" PRIMARY KEY ("id")
);
