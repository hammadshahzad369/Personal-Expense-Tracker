import mongoose from "mongoose";

const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 10;

// Kept in the database so that every running copy of the server shares the count.
const loginAttemptSchema = new mongoose.Schema(
  {
    _id: String,
    count: { type: Number, default: 0 },
    expiresAt: { type: Date, expires: 0 },
  },
  { versionKey: false }
);

const LoginAttempt = mongoose.model("LoginAttempt", loginAttemptSchema);

const currentKey = (email) => `${Math.floor(Date.now() / WINDOW_MS)}:${email}`;

// Counts this attempt first, so many requests at once can't slip past the limit.
export async function allowAttempt(email) {
  const attempt = await LoginAttempt.findByIdAndUpdate(
    currentKey(email),
    { $inc: { count: 1 }, $setOnInsert: { expiresAt: new Date(Date.now() + WINDOW_MS) } },
    { upsert: true, returnDocument: "after" }
  );
  return attempt.count <= MAX_ATTEMPTS;
}

export const clearAttempts = (email) => LoginAttempt.deleteOne({ _id: currentKey(email) });
