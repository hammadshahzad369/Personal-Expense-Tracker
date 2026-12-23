import { connectDB } from "../config/db.js";
import { findSession } from "../utils/session.js";

// Lets a request through only with a valid session, and records whose it is.
export async function requireAuth(req, res, next) {
  try {
    await connectDB();
    const session = await findSession(req);
    if (!session) return res.status(401).json({ message: "Please log in" });
    req.userId = session.user;
    next();
  } catch (error) {
    next(error);
  }
}
