import { createHash, randomBytes } from "node:crypto";
import Session from "../models/Session.js";

const MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;
const isLive = Boolean(process.env.VERCEL);
// Browsers only accept the __Host- prefix on a secure cookie tied to one address.
const COOKIE_NAME = isLive ? "__Host-session" : "session";
const COOKIE_OPTIONS = { httpOnly: true, secure: isLive, sameSite: "strict", path: "/" };

const hash = (token) => createHash("sha256").update(token).digest("hex");

function readToken(req) {
  const cookies = (req.headers.cookie ?? "").split(";").map((cookie) => cookie.trim());
  const found = cookies.find((cookie) => cookie.startsWith(`${COOKIE_NAME}=`));
  return found?.slice(COOKIE_NAME.length + 1);
}

export async function startSession(res, userId) {
  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + MAX_AGE_MS);
  await Session.create({ tokenHash: hash(token), user: userId, expiresAt });
  res.cookie(COOKIE_NAME, token, { ...COOKIE_OPTIONS, maxAge: MAX_AGE_MS });
}

export async function findSession(req) {
  const token = readToken(req);
  if (!token) return null;
  // MongoDB removes expired sessions about once a minute, so check the time as well.
  return Session.findOne({ tokenHash: hash(token), expiresAt: { $gt: new Date() } });
}

export async function endSession(req, res) {
  const token = readToken(req);
  if (token) await Session.deleteOne({ tokenHash: hash(token) });
  res.clearCookie(COOKIE_NAME, COOKIE_OPTIONS);
}
