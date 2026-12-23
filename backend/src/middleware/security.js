import { rateLimit } from "express-rate-limit";
import helmet from "helmet";

const WINDOW_MS = 5 * 60 * 1000;

// The API only returns JSON, so browsers may not load or frame anything from it.
export const securityHeaders = helmet({
  contentSecurityPolicy: {
    useDefaults: false,
    directives: { defaultSrc: ["'none'"], frameAncestors: ["'none'"] },
  },
  // The same value Vercel uses.
  strictTransportSecurity: { maxAge: 63072000, includeSubDomains: true, preload: true },
  xFrameOptions: { action: "deny" },
});

// Stops browsers and proxies from keeping copies of money records.
export function noStore(req, res, next) {
  res.set("Cache-Control", "no-store");
  next();
}

// Counts live in memory, so each running copy of the server keeps its own.
const limiter = (options) =>
  rateLimit({
    windowMs: WINDOW_MS,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: { message: "Too many requests. Please try again in a few minutes." },
    ...options,
  });

// Requests from the web app can reach the API from shared addresses, so the limits
// by address are high. Logged-in people have their own lower limits below.
export const addressLimiter = limiter({ limit: 1000 });
export const authLimiter = limiter({ limit: 100 });

const byUser = (req) => String(req.userId);
export const requestLimiter = limiter({ limit: 300, keyGenerator: byUser });
export const writeLimiter = limiter({
  limit: 60,
  keyGenerator: byUser,
  skip: (req) => ["GET", "HEAD", "OPTIONS"].includes(req.method),
});
