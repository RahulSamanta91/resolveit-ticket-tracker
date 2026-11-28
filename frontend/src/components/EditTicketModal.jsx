
import { useEffect, useState } from "react";
import "../styles/createTicketModal.css";

function EditTicketModal({ isOpen, ticket, onClose, onSubmit, loading }) {
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        category: "",
        priority: "",
        status: "",
    });

    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (ticket) {
            setFormData({
                title: ticket.title || "",
                description: ticket.description || "",
                category: ticket.category || "",
                priority: ticket.priority || "",
                status: ticket.status || "Open",
            });
            setErrors({});
        }
    }, [ticket]);

    if (!isOpen || !ticket) return null;

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

        setErrors((prev) => ({
            ...prev,
            [name]: "",
        }));
    };

    const validateForm = () => {
        const newErrors = {};

        if (formData.title.trim().length < 5) {
            newErrors.title = "Title must contain at least 5 characters.";
        } else if (formData.title.trim().length > 100) {
            newErrors.title = "Title cannot exceed 100 characters.";
        }

        if (!formData.description.trim()) {
            newErrors.description = "Description is required.";
        } else if (formData.description.length > 500) {
            newErrors.description = "Description cannot exceed 500 characters.";
        }

        if (!["Hardware", "Software", "Network"].includes(formData.category)) {
            newErrors.category = "Please select a valid category.";
        }

        if (!["Low", "Medium", "High"].includes(formData.priority)) {
            newErrors.priority = "Please select a valid priority.";
        }

        if (!["Open", "In Progress", "Closed"].includes(formData.status)) {
            newErrors.status = "Please select a valid status.";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        onSubmit({
            title: formData.title.trim(),
            description: formData.description.trim(),
            category: formData.category,
            priority: formData.priority,
            status: formData.status,
        });
    };

    const handleClose = () => {
        setErrors({});
        onClose();
    };

    return (
        <div className="modal-overlay" onClick={handleClose}>
            <div
                className="ticket-modal"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="modal-header">
                    <div>
                        <h2>Edit Ticket #{ticket.ticket_id}</h2>
                        <p>Update the ticket details below.</p>
                    </div>

                    <button
                        type="button"
                        className="modal-close"
                        onClick={handleClose}
                        disabled={loading}
                    >
                        ×
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="edit-title">Title</label>
                        <input
                            id="edit-title"
                            name="title"
                            type="text"
                            value={formData.title}
                            onChange={handleChange}
                            maxLength={100}
                            disabled={loading}
                        />
                        {errors.title && <small className="error-message">{errors.title}</small>}
                    </div>

                    <div className="form-group">
                        <label htmlFor="edit-description">Description</label>
                        <textarea
                            id="edit-description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            maxLength={500}
                            disabled={loading}
                        />
                        {errors.description && <small className="error-message">{errors.description}</small>}
                    </div>

                    <div className="form-group">
                        <label htmlFor="edit-category">Category</label>
                        <select
                            id="edit-category"
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            disabled={loading}
                        >
                            <option value="">Select category</option>
                            <option value="Hardware">Hardware</option>
                            <option value="Software">Software</option>
                            <option value="Network">Network</option>
                        </select>
                        {errors.category && <small className="error-message">{errors.category}</small>}
                    </div>

                    <div className="form-group">
                        <label htmlFor="edit-priority">Priority</label>
                        <select
                            id="edit-priority"
                            name="priority"
                            value={formData.priority}
                            onChange={handleChange}
                            disabled={loading}
                        >
                            <option value="">Select priority</option>
                            <option value="Low">Low</option>
                            <option value="Medium">Medium</option>
                            <option value="High">High</option>
                        </select>
                        {errors.priority && <small className="error-message">{errors.priority}</small>}
                    </div>

                    <div className="form-group">
                        <label htmlFor="edit-status">Status</label>
                        <select
                            id="edit-status"
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                            disabled={loading}
                        >
                            <option value="Open">Open</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Closed">Closed</option>
                        </select>
                        {errors.status && <small className="error-message">{errors.status}</small>}
                    </div>

                    <div className="modal-actions">
                        <button
                            type="button"
                            className="cancel-btn"
                            onClick={handleClose}
                            disabled={loading}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="create-btn"
                            disabled={loading}
                        >
                            {loading ? "Updating..." : "Update Ticket"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default EditTicketModal;
