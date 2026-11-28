
import express from "express";

import {
  getTickets,
  addTicket,
  editTicket,
} from "../controllers/ticketController.js";

import {
  validateTicket,
  validateTicketUpdate,
  validateTicketId,
  validateTicketQuery,
} from "../middleware/ticketValidation.js";

const router = express.Router();

// GET /api/tickets
// Fetch tickets, optionally using title search and status filtering.
router.get("/", validateTicketQuery, getTickets);

// POST /api/tickets
// Validate the request before creating a new ticket.
router.post("/", validateTicket, addTicket);

// PUT /api/tickets/:id
// Validate both the ticket ID and the fields being updated.
router.put(
  "/:id",
  validateTicketId,
  validateTicketUpdate,
  editTicket
);

export default router;
