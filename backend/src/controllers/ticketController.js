
import {
  getAllTickets,
  createTicket,
  updateTicket,
} from "../services/ticketService.js";

// Get all tickets, with optional title search and status filtering.
export const getTickets = async (req, res, next) => {
  try {
    const { search, status } = req.query;

    const tickets = await getAllTickets({ search, status });

    res.status(200).json({
      success: true,
      count: tickets.length,
      data: tickets,
    });
  } catch (error) {
    next(error);
  }
};

// Create a new ticket after the validation middleware approves the data.
export const addTicket = async (req, res, next) => {
  try {
    const newTicket = await createTicket(req.body);

    res.status(201).json({
      success: true,
      message: "Ticket created successfully.",
      data: newTicket,
    });
  } catch (error) {
    next(error);
  }
};

// Update an existing ticket using its ID.
export const editTicket = async (req, res, next) => {
  try {
    const ticketId = req.params.id;

    const updatedTicket = await updateTicket(ticketId, req.body);

    // The service returns null when the requested ticket does not exist.
    if (!updatedTicket) {
      return res.status(404).json({
        success: false,
        message: `Ticket with ID ${ticketId} was not found.`,
      });
    }

    res.status(200).json({
      success: true,
      message: "Ticket updated successfully.",
      data: updatedTicket,
    });
  } catch (error) {
    next(error);
  }
};
