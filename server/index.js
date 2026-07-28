import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import stockRoutes from "./routes/stocks.js";
import newsRoutes from "./routes/news.js";
import aiRoutes from "./routes/ai.js";

dotenv.config();

const app = express();

// =====================
// Trust Proxy
// =====================
app.set("trust proxy", 1);

// =====================
// Middleware
// =====================

const allowedOrigins = (
  process.env.CLIENT_URLS ||
  "http://localhost:5173"
)
  .split(",")
  .map((url) => url.trim());

app.use(
  cors({
    origin(origin, callback) {
      // Allow requests without origin (Postman, curl, server-to-server)
      if (!origin) return callback(null, true);

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  })
);

app.use(express.json());

// =====================
// Routes
// =====================

app.use("/api/stocks", stockRoutes);
app.use("/api/news", newsRoutes);
app.use("/api/ai", aiRoutes);

// =====================
// Home
// =====================

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "🚀 Pulse Market API Running",
    environment: process.env.NODE_ENV || "development",
  });
});

// =====================
// Health Check
// =====================

app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    status: "OK",
    timestamp: new Date().toISOString(),
  });
});

// =====================
// 404 Handler
// =====================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: "Route Not Found",
  });
});

// =====================
// Error Handler
// =====================

app.use((err, req, res, next) => {
  console.error(err);

  res.status(err.status || 500).json({
    success: false,
    error:
      process.env.NODE_ENV === "production"
        ? "Internal Server Error"
        : err.message,
  });
});

// =====================
// Local Development
// =====================

if (process.env.NODE_ENV !== "production") {
  const PORT = process.env.PORT || 8787;

  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);

    console.log(
      "Polygon:",
      process.env.POLYGON_API_KEY ? "Loaded ✅" : "Missing ❌"
    );

    console.log(
      "OpenRouter:",
      process.env.OPENROUTER_API_KEY ? "Loaded ✅" : "Missing ❌"
    );

    console.log(
      "Client URLs:",
      process.env.CLIENT_URLS || "http://localhost:5173"
    );
  });
}

// =====================
// Export for Vercel
// =====================

export default app;