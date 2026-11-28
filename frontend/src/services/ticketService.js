
import axios from "axios";

// Keep the backend URL in one place so it is easy to change later.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Fetch tickets with optional search and status filters.
export const getTickets = async (search = "", status = "") => {
  const response = await api.get("/tickets", {
    params: {
      ...(search && { search }),
      ...(status && { status }),
    },
  });

  return response.data;
};

// Create a new ticket.
export const createTicket = async (ticketData) => {
  const response = await api.post("/tickets", ticketData);

  return response.data;
};

// Update an existing ticket.
export const updateTicket = async (ticketId, ticketData) => {
  const response = await api.put(`/tickets/${ticketId}`, ticketData);

  return response.data;
};
