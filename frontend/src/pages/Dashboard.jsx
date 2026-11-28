
import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import TicketList from "../components/TicketList";
import SearchFilter from "../components/SearchFilter";
import { getTickets, createTicket, updateTicket } from "../services/ticketService";
import CreateTicketModal from "../components/CreateTicketModal";
import Toast from "../components/Toast";
import EditTicketModal from "../components/EditTicketModal";

import "../styles/dashboard.css";

function Dashboard() {
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");

    const [isModalOpen, setIsModalOpen] = useState(false);

    const [isCreatingTicket, setIsCreatingTicket] = useState(false);

    const [toast, setToast] = useState({
        message: "",
        type: "success",
    });

    const [selectedTicket, setSelectedTicket] = useState(null);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);

    const [isUpdatingTicket, setIsUpdatingTicket] = useState(false);

    const handleEditTicket = (ticket) => {
        setSelectedTicket(ticket);
        setIsEditModalOpen(true);
    };

    const filteredTickets = tickets.filter((ticket) => {
        const matchesSearch = ticket.title
            ?.toLowerCase()
            .includes(searchTerm.toLowerCase());

        const matchesStatus =
            statusFilter === "All" || ticket.status === statusFilter;

        return matchesSearch && matchesStatus;
    });



    // Fetch tickets from the backend and update the dashboard.
    const fetchTickets = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await getTickets();

            // Make sure the dashboard always receives an array of tickets.
            const ticketData = Array.isArray(response.data)
                ? response.data
                : [];

            setTickets(ticketData);
        } catch (error) {
            // Show a useful message instead of exposing technical details.
            const message =
                error.response?.data?.message ||
                "Something went wrong while fetching tickets.";

            setError(message);
        } finally {
            setLoading(false);
        }
    };

    // Create a new ticket and refresh the dashboard.
    const handleCreateTicket = async (formData) => {
        try {
            setIsCreatingTicket(true);
            setError("");

            const response = await createTicket(formData);

            if (response.success) {
                setIsModalOpen(false);
                setSearchTerm("");
                setStatusFilter("All");

                await fetchTickets();

                setToast({
                    message: "Ticket created successfully!",
                    type: "success",
                });
            }
        } catch (error) {
            const message =
                error.response?.data?.errors?.join(" ") ||
                error.response?.data?.message ||
                "Something went wrong while creating the ticket.";

            setToast({
                message,
                type: "error",
            });
        } finally {
            setIsCreatingTicket(false);
        }
    };

    const handleUpdateTicket = async (formData) => {
        try {
            setIsUpdatingTicket(true);

            const response = await updateTicket(
                selectedTicket.ticket_id,
                formData
            );

            if (response.success) {
                setIsEditModalOpen(false);
                setSelectedTicket(null);

                await fetchTickets();

                setToast({
                    message: "Ticket updated successfully!",
                    type: "success",
                });
            }
        } catch (error) {
            const message =
                error.response?.data?.errors?.join(" ") ||
                error.response?.data?.message ||
                "Something went wrong while updating the ticket.";

            setToast({
                message,
                type: "error",
            });
        } finally {
            setIsUpdatingTicket(false);
        }
    };

    // Load tickets when the dashboard first appears.
    useEffect(() => {
        fetchTickets();
    }, []);

    return (
        <div className="dashboard">
            <Navbar />
            <Toast
                message={toast.message}
                type={toast.type}
                onClose={() => setToast({ message: "", type: "success" })}
            />
            <main className="dashboard-content">
                <section className="dashboard-heading">
                    <div>
                        <h1>Ticket Dashboard</h1>
                        <p>Manage and track your IT support requests.</p>
                    </div>

                    <button
                        className="refresh-button"
                        onClick={fetchTickets}
                        disabled={loading}
                    >
                        ↻ Refresh
                    </button>
                </section>

                <section className="dashboard-summary">
                    <div className="summary-card">
                        <span>Total Tickets</span>
                        <h2>{loading ? "—" : tickets.length}</h2>
                    </div>
                </section>

                <section className="tickets-section">
                    <div className="section-heading">
                        <div>
                            <h2>All Tickets</h2>
                            <p>Recently created support tickets</p>
                        </div>
                    </div>
                    <button
                        className="add-ticket-btn"
                        onClick={() => setIsModalOpen(true)}
                    >
                        + Create Ticket
                    </button>
                    <SearchFilter
                        searchTerm={searchTerm}
                        setSearchTerm={setSearchTerm}
                        statusFilter={statusFilter}
                        setStatusFilter={setStatusFilter}
                    />
                    <TicketList
                        tickets={filteredTickets}
                        loading={loading}
                        error={error}
                        onEdit={handleEditTicket}
                    />
                </section>
            </main>
            <CreateTicketModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSubmit={handleCreateTicket}
                loading={isCreatingTicket}
            />
            <EditTicketModal
                isOpen={isEditModalOpen}
                ticket={selectedTicket}
                onClose={() => {
                    setIsEditModalOpen(false);
                    setSelectedTicket(null);
                }}
                onSubmit={handleUpdateTicket}
                loading={isUpdatingTicket}
            />
        </div>
    );
}

export default Dashboard;
