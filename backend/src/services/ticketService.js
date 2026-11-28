
import db from "../config/db.js";

// Fetch tickets with optional title search and status filtering.
export const getAllTickets = async ({ search, status }) => {
  let query = "SELECT * FROM tickets WHERE 1 = 1";
  const values = [];

  // Search only within ticket titles.
  if (search) {
    query += " AND title LIKE ?";
    values.push(`%${search}%`);
  }

  // Apply the status filter if the user selected one.
  if (status) {
    query += " AND status = ?";
    values.push(status);
  }

  // Always display the newest tickets first.
  query += " ORDER BY created_at DESC, ticket_id DESC";

  const [tickets] = await db.execute(query, values);

  return tickets;
};

// Create a new ticket and return the saved record.
export const createTicket = async (ticketData) => {
  const {
    title,
    description,
    category,
    priority,
  } = ticketData;

  const query = `
    INSERT INTO tickets (title, description, category, priority)
    VALUES (?, ?, ?, ?)
  `;

  const values = [title, description, category, priority];

  const [result] = await db.execute(query, values);

  // MySQL generates the ticket ID automatically.
  // Fetch the newly created record so the frontend gets all its fields.
  const [tickets] = await db.execute(
    "SELECT * FROM tickets WHERE ticket_id = ?",
    [result.insertId]
  );

  return tickets[0];
};


// Update an existing ticket using only the fields provided.
export const updateTicket = async (ticketId, ticketData) => {
  const allowedFields = [
    "title",
    "description",
    "category",
    "priority",
    "status",
  ];

  // Keep only fields that are allowed to be updated.
  const fieldsToUpdate = Object.keys(ticketData).filter((field) =>
    allowedFields.includes(field)
  );

  if (fieldsToUpdate.length === 0) {
    const error = new Error("No valid fields provided for update.");
    error.statusCode = 400;
    throw error;
  }

  // Check whether the requested ticket actually exists.
  const [existingTickets] = await db.execute(
    "SELECT ticket_id FROM tickets WHERE ticket_id = ?",
    [ticketId]
  );

  if (existingTickets.length === 0) {
    return null;
  }

  // Build the UPDATE query using only our predefined column names.
  // User-provided values are still passed separately as parameters.
  const setClause = fieldsToUpdate
    .map((field) => `${field} = ?`)
    .join(", ");

  const values = fieldsToUpdate.map((field) => ticketData[field]);

  values.push(ticketId);

  const query = `
    UPDATE tickets
    SET ${setClause}
    WHERE ticket_id = ?
  `;

  await db.execute(query, values);

  // Return the latest version of the ticket after updating it.
  const [updatedTickets] = await db.execute(
    "SELECT * FROM tickets WHERE ticket_id = ?",
    [ticketId]
  );

  return updatedTickets[0];
};
