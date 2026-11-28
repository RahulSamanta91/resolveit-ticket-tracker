
function TicketCard({ ticket, onEdit }) {
  const formattedDate = new Date(ticket.created_at).toLocaleDateString(
    "en-IN",
    {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }
  );

  return (
    <tr>
      <td className="ticket-id">#{ticket.ticket_id}</td>

      <td>
        <div className="ticket-title">{ticket.title}</div>
        <div className="ticket-description">{ticket.description}</div>
      </td>

      <td>{ticket.category}</td>

      <td>
        <span className={`priority-badge ${ticket.priority.toLowerCase()}`}>
          {ticket.priority}
        </span>
      </td>

      <td>
        <span
          className={`ticket-status ${ticket.status
            .toLowerCase()
            .replace(" ", "-")}`}
        >
          {ticket.status}
        </span>
      </td>

      <td className="ticket-date">{formattedDate}</td>

      <td>
        <button
          className="edit-ticket-btn"
          onClick={() => onEdit(ticket)}
        >
          Edit
        </button>
      </td>
    </tr>
  );
}

export default TicketCard;
