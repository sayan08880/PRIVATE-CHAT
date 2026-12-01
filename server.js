/**
 * PRIVATE CHAT - Secure Node.js Backend
 * Serves the frontend with security headers, rate limiting,
 * and a correct CSP so Firebase Realtime Database can connect quickly.
 */

const express = require("express");
const path = require("path");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

const app = express();
const PORT = process.env.PORT || 3000;

// Security middleware — CSP must allow Firebase RTDB websockets + long-polling
app.use(
  helmet({
    contentSecurityPolicy: {
      useDefaults: true,
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: [
          "'self'",
          "'unsafe-inline'",
          "https://www.gstatic.com",
          // Firebase long-polling fallback injects scripts from the DB host
          "https://*.firebaseio.com",
          "https://*.firebasedatabase.app",
        ],
        styleSrc: ["'self'", "'unsafe-inline'"],
        imgSrc: ["'self'", "data:", "blob:"],
        connectSrc: [
          "'self'",
          "https://*.firebaseio.com",
          "wss://*.firebaseio.com",
          "https://*.firebasedatabase.app",
          "wss://*.firebasedatabase.app",
          "https://*.googleapis.com",
          "https://identitytoolkit.googleapis.com",
          "https://securetoken.googleapis.com",
        ],
        frameSrc: [
          "'self'",
          "https://*.firebaseio.com",
          "https://*.firebasedatabase.app",
        ],
        fontSrc: ["'self'", "data:"],
        objectSrc: ["'none'"],
        baseUri: ["'self'"],
        formAction: ["'self'"],
        // Keep upgradeInsecureRequests off in local http://localhost
        upgradeInsecureRequests: null,
      },
    },
    // Avoid COEP blocking cross-origin Firebase modules
    crossOriginEmbedderPolicy: false,
    crossOriginResourcePolicy: { policy: "cross-origin" },
  })
);

app.use(
  cors({
    origin: true,
    credentials: true,
  })
);

// Rate limit only API routes — NOT static assets (was slowing page loads)
const apiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 120,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "API rate limit exceeded. Try again shortly." },
});

const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 1000,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many requests, please try again later." },
});

app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: false, limit: "16kb" }));

// Static frontend first — no heavy rate limit
app.use(
  express.static(path.join(__dirname, "public"), {
    maxAge: process.env.NODE_ENV === "production" ? "1h" : 0,
    etag: true,
    lastModified: true,
  })
);

// Health / status
app.get("/api/health", apiLimiter, (req, res) => {
  res.json({
    status: "ok",
    service: "PRIVATE CHAT",
    version: "2.2.0",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// Optional token validation helper
app.post("/api/validate-token", apiLimiter, (req, res) => {
  const { token } = req.body || {};
  if (!token || typeof token !== "string") {
    return res.status(400).json({ valid: false, error: "Token required" });
  }
  const cleaned = token.replace(/\s+/g, "").replace(/[.#$/[\]]/g, "_");
  if (cleaned.length < 3 || cleaned.length > 40) {
    return res.status(400).json({ valid: false, error: "Invalid token length" });
  }
  res.json({ valid: true, cleaned });
});

// Soft rate limit for other routes
app.use(generalLimiter);

// SPA fallback
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack || err);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`\n🔒 PRIVATE CHAT server running`);
  console.log(`   → http://localhost:${PORT}`);
  console.log(`   → Health: http://localhost:${PORT}/api/health\n`);
});
