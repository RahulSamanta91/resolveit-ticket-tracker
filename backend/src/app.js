import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import ticketRoutes from "./routes/ticketRoutes.js";

dotenv.config();

import { notFound, errorHandler } from "./middleware/errorMiddleware.js";

const app = express();

// Allow our React frontend to communicate with this backend.
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
  })
);

// Parse incoming JSON so we can access request data through req.body.
app.use(express.json());

app.use("/api/tickets", ticketRoutes);

// If no route matches the request, return a proper 404 response.
app.use(notFound);

// Keep error handling in one place instead of repeating it in every route.
app.use(errorHandler);

export default app;
