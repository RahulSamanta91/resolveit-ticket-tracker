
import TicketCard from "./TicketCard";

function TicketList({ tickets, loading, error, onEdit }) {
  if (loading) {
    return (
      <div className="table-message">
        <div className="loader"></div>
        <p>Loading tickets...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="table-message error-message">
        <h3>Unable to load tickets</h3>
        <p>{error}</p>
      </div>
    );
  }

  if (!tickets || tickets.length === 0) {
    return (
      <div className="table-message">
        <h3>No tickets found</h3>
        <p>There are currently no tickets to display.</p>
      </div>
    );
  }

  return (
    <div className="table-container">
      <table className="ticket-table">
        <thead>
          <tr>
            <th>Ticket ID</th>
            <th>Ticket Details</th>
            <th>Category</th>
            <th>Priority</th>
            <th>Status</th>
            <th>Created At</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {tickets.map((ticket) => (
            <TicketCard
              key={ticket.ticket_id}
              ticket={ticket}
              onEdit={onEdit}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TicketList;
