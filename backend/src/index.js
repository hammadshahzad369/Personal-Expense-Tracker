import "dotenv/config";
import cors from "cors";
import express from "express";
import { connectDB } from "./config/db.js";
import { errorHandler, notFound } from "./middleware/errors.js";
import transactionRoutes from "./routes/transactionRoutes.js";

const app = express();

// CLIENT_URL wins. Without it, allow the local and the live frontend.
const DEFAULT_CLIENTS =
  "http://localhost:5173,https://frontend-six-phi-ii2tbpz187.vercel.app";
const allowedOrigins = (process.env.CLIENT_URL || DEFAULT_CLIENTS)
  .split(",")
  .map((url) => url.trim().replace(/\/+$/, ""));

app.use(cors({ origin: allowedOrigins }));
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Expense Tracker API is running" });
});

app.use("/api/transactions", transactionRoutes);

app.use(notFound);
app.use(errorHandler);

// Vercel runs the exported app itself, so only listen on a port elsewhere.
if (!process.env.VERCEL) {
  const port = process.env.PORT || 5000;
  app.listen(port, () => console.log(`API running on http://localhost:${port}`));
  connectDB()
    .then(() => console.log("Connected to MongoDB"))
    .catch((error) => console.error("MongoDB connection failed:", error.message));
}

export default app;
