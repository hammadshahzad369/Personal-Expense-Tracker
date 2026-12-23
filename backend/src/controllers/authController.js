import { connectDB } from "../config/db.js";
import { allowAttempt, clearAttempts } from "../models/LoginAttempt.js";
import User from "../models/User.js";
import { hashPassword, verifyPassword } from "../utils/password.js";
import { endSession, findSession, startSession } from "../utils/session.js";
import { validateCredentials } from "../utils/validateCredentials.js";

// Checked when an email has no account, so both cases take the same time.
const unusedHash = hashPassword("no account has this password");

export async function signUp(req, res, next) {
  try {
    const { data, errors, isValid } = validateCredentials(req.body);
    if (!isValid) return res.status(400).json({ message: "Validation failed", errors });

    await connectDB();
    // Waits for the unique email index, which stops two accounts sharing an email.
    await User.init();
    const passwordHash = await hashPassword(data.password);
    const user = await User.create({ email: data.email, passwordHash });
    await startSession(res, user._id);
    res.status(201).json({ user: { email: user.email } });
  } catch (error) {
    if (error.code === 11000) {
      const errors = { email: "An account with this email already exists" };
      return res.status(400).json({ message: "Validation failed", errors });
    }
    next(error);
  }
}

export async function logIn(req, res, next) {
  try {
    const { data, isValid } = validateCredentials(req.body);
    if (!isValid) return res.status(401).json({ message: "Email or password is incorrect" });

    await connectDB();
    if (!(await allowAttempt(data.email))) {
      return res
        .status(429)
        .json({ message: "Too many attempts. Please try again in 15 minutes." });
    }

    const user = await User.findOne({ email: data.email }).select("+passwordHash");
    const matches = await verifyPassword(data.password, user?.passwordHash ?? (await unusedHash));
    if (!user || !matches) {
      return res.status(401).json({ message: "Email or password is incorrect" });
    }

    await clearAttempts(data.email);
    await startSession(res, user._id);
    res.status(200).json({ user: { email: user.email } });
  } catch (error) {
    next(error);
  }
}

export async function logOut(req, res, next) {
  try {
    await connectDB();
    await endSession(req, res);
    res.status(204).end();
  } catch (error) {
    next(error);
  }
}

// Tells the web app who is logged in. No session is a normal answer, not an error.
export async function getCurrentUser(req, res, next) {
  try {
    await connectDB();
    const session = await findSession(req);
    const user = session && (await User.findById(session.user));
    res.status(200).json({ user: user ? { email: user.email } : null });
  } catch (error) {
    next(error);
  }
}
