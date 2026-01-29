import { Router } from "express";
import { buyItem, createItem, getItems } from "./auction.controller.js";

const router = Router();

router.get("/", getItems);
router.post("/create",createItem);
router.patch("/buy",buyItem);

export default router;
