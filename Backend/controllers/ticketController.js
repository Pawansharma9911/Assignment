import Ticket from "../models/Ticket.js";
import { analyzeTicket } from "../services/analyzer.js";

export const analyzeTicketController = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message required" });
    }

    const analysis = analyzeTicket(message);

    const ticket = await Ticket.create({
      message,
      ...analysis
    });

    res.json(ticket);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getTickets = async (req, res) => {
  const tickets = await Ticket.find().sort({ createdAt: -1 });
  res.json(tickets);
};