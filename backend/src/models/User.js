import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, maxlength: 254 },
    // Left out of query results unless a query asks for it.
    passwordHash: { type: String, required: true, select: false },
  },
  { timestamps: true, versionKey: false }
);

export default mongoose.model("User", userSchema);
