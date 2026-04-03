import express from "express";
import { analyzeTicketController, getTickets } from "../controllers/ticketController.js";

const router = express.Router();

router.post("/analyze", analyzeTicketController);
router.get("/", getTickets);

export default router;