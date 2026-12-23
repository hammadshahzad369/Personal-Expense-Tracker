import mongoose from "mongoose";

let connection = null;

// Reuses one connection. On Vercel the same server copy can handle many
// requests, so opening a new connection each time would be slow.
export function connectDB() {
  if (!process.env.MONGO_URI) {
    return Promise.reject(new Error("MONGO_URI is not set"));
  }

  if (!connection) {
    connection = mongoose
      .connect(process.env.MONGO_URI, {
        dbName: "expense_tracker",
        serverSelectionTimeoutMS: 8000,
      })
      .catch((error) => {
        // Forget the failed attempt so the next request can try again.
        connection = null;
        throw error;
      });
  }

  return connection;
}
