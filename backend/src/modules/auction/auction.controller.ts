import type { Request, Response, NextFunction } from "express";
import { buyOneAuctionItem, createAuctionItemService, getAllAuctionItemsService } from "./auction.service.js";

export async function getItems(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const result = await getAllAuctionItemsService();
    return res.status(result.statusCode).json({message:result.message,data:result.data});
  } catch (err) {
    next(err);
  }
}

export async function createItem(req:Request,res:Response,next:NextFunction){
  const {title,startingPrice}= req.body;
  const id = (req as any).id;
  const {message,statusCode,data} = await createAuctionItemService(title,startingPrice,id);
  return res.status(statusCode).json({message,data});
}

export async function buyItem(req:Request,res:Response,next:NextFunction){
  const {auctionItemid,currentBidding} = req.body;
  const id = (req as any).id;
  const {message,data,statusCode} = await buyOneAuctionItem(auctionItemid,id,currentBidding);
  return res.status(statusCode).json({message:message,data:data});
}

