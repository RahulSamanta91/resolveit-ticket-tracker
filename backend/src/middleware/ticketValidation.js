
const allowedCategories = ["Hardware", "Software", "Network"];
const allowedPriorities = ["Low", "Medium", "High"];
const allowedStatuses = ["Open", "In Progress", "Closed"];

// These are the only fields a client can provide when creating a ticket.
const createFields = ["title", "description", "category", "priority"];

// These are the fields that can be changed after a ticket is created.
const updateFields = [...createFields, "status"];

// Validate the complete data received when creating a ticket.
export const validateTicket = (req, res, next) => {
  const data = req.body;
  const errors = [];
  // Reject fields that are not part of the ticket creation form.
  const invalidFields = Object.keys(data).filter(
    (field) => !createFields.includes(field)
  );

  if (invalidFields.length > 0) {
    errors.push(`Invalid fields: ${invalidFields.join(", ")}.`);
  }

  if (
    typeof data.title !== "string" ||
    data.title.trim().length < 5 ||
    data.title.trim().length > 100
  ) {
    errors.push("Title must be between 5 and 100 characters.");
  }

  if (
    typeof data.description !== "string" ||
    data.description.trim().length === 0 ||
    data.description.length > 500
  ) {
    errors.push("Description is required and cannot exceed 500 characters.");
  }

  if (!allowedCategories.includes(data.category)) {
    errors.push("Category must be Hardware, Software, or Network.");
  }

  if (!allowedPriorities.includes(data.priority)) {
    errors.push("Priority must be Low, Medium, or High.");
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Validation failed.",
      errors,
    });
  }

  next();
};

// Validate only the fields provided during an update.
export const validateTicketUpdate = (req, res, next) => {
  const data = req.body;
  const errors = [];
  const fields = Object.keys(data);

  if (fields.length === 0) {
    errors.push("At least one field is required for an update.");
  }

  const invalidFields = fields.filter(
    (field) => !updateFields.includes(field)
  );

  if (invalidFields.length > 0) {
    errors.push(`Invalid fields: ${invalidFields.join(", ")}.`);
  }

  if ("title" in data) {
    if (
      typeof data.title !== "string" ||
      data.title.trim().length < 5 ||
      data.title.trim().length > 100
    ) {
      errors.push("Title must be between 5 and 100 characters.");
    }
  }

  if ("description" in data) {
    if (
      typeof data.description !== "string" ||
      data.description.trim().length === 0 ||
      data.description.length > 500
    ) {
      errors.push("Description is required and cannot exceed 500 characters.");
    }
  }

  if ("category" in data && !allowedCategories.includes(data.category)) {
    errors.push("Invalid category.");
  }

  if ("priority" in data && !allowedPriorities.includes(data.priority)) {
    errors.push("Invalid priority.");
  }

  if ("status" in data && !allowedStatuses.includes(data.status)) {
    errors.push("Invalid status.");
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Validation failed.",
      errors,
    });
  }

  next();
};

// Make sure the ticket ID in the URL is a valid positive integer.
export const validateTicketId = (req, res, next) => {
  const ticketId = Number(req.params.id);

  if (!Number.isSafeInteger(ticketId) || ticketId <= 0) {
    return res.status(400).json({
      success: false,
      message: "Ticket ID must be a valid positive integer.",
    });
  }

  // Convert it once so the controller can use a numeric ID.
  req.params.id = ticketId;

  next();
};

// Validate optional search and status query parameters.
export const validateTicketQuery = (req, res, next) => {
  const { search, status } = req.query;

  if (search !== undefined && typeof search !== "string") {
    return res.status(400).json({
      success: false,
      message: "Search must be a valid string.",
    });
  }

  if (status !== undefined && !allowedStatuses.includes(status)) {
    return res.status(400).json({
      success: false,
      message: "Status must be Open, In Progress, or Closed.",
    });
  }

  next();
};
