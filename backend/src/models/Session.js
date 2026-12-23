import mongoose from "mongoose";

const sessionSchema = new mongoose.Schema(
  {
    // Only a hash is stored, so a copy of the database can't be used to sign in.
    tokenHash: { type: String, required: true, unique: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    // MongoDB deletes each session once this time passes.
    expiresAt: { type: Date, required: true, expires: 0 },
  },
  { versionKey: false }
);

export default mongoose.model("Session", sessionSchema);
