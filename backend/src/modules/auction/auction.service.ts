import { prisma } from "../../lib/prisma.js";


  // id              String   @id @default(uuid())
  // title           String
  // startingPrice   Int
  // currentBid      Int
  // highestBidderId String?
  // endsAt          DateTime
  // createdAt       DateTime @default(now())
export const createAuctionItemService = async (title:string,startingPrice:number,userId:string)=>{
  if(!title||!startingPrice){
    return {
      data:null,
      message:"Required fields are missing",
      statusCode:400
    }
  }



  const endsAt = new Date(Date.now()+(24*60*60*1000));
  const currentBid = startingPrice;

  const auctionItem = await prisma.auctionItem.create({data:{title,startingPrice,currentBid,highestBidderId:null,endsAt}});
  
  return {
    data:auctionItem,
    message:"Created Auction item",
    statusCode:201
  }
}

export const getAllAuctionItemsService = async ()=>{
  const auctionItems = await prisma.auctionItem.findMany();

  return {
    data:auctionItems,
    message:"All items searched",
    statusCode:200
  }
}

export const buyOneAuctionItem = async (auctionItemid:string,userId:string,currentBidding:number)=>{
  if(!auctionItemid||!userId){
    return {
      data:null,
      message:"Required fields are missing",
      statusCode:400
    }
  }

  const user = await prisma.user.findUnique({where:{id:userId}});

  if(!user){
    return {
      data:null,
      message:"User not found",
      statusCode:400
    }
  }

  let auctionItem = await prisma.auctionItem.findUnique({where:{id:auctionItemid}});

  if(!auctionItem){
    return {
      data:null,
      message:"item not found",
      statusCode:400
    }
  }

  if(auctionItem.endsAt<new Date(Date.now())){
    return {
      data:null,
      message:"Auction ended",
      statusCode:400
    }
  }

  if(auctionItem.creatorId===userId){
    return {
      data:null,
      message:"Cant bid at your own item",
      statusCode:400
    }
  }

  if(currentBidding<=auctionItem.currentBid||currentBidding<=auctionItem.startingPrice){
    return{
      data:null,
      message:"Bid higher",
      statusCode:400
    }
  }

  auctionItem = await prisma.auctionItem.update({where:{id:auctionItemid},data:{highestBidderId:userId,currentBid:currentBidding}});

  return {
    data:auctionItem,
    message:"bidded successfully",
    statusCode:200
  }
}