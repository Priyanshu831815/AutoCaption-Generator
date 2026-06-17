import express from 'express';
import cors from 'cors'; // Removed the accidental double semicolon
import apiRoutes from './routes/Captionroutes.js';

const app = express();

// 1. Middleware (Runs first on every request)
app.use(cors({ 
  origin: process.env.CLIENT_URL || "http://localhost:5173",
  methods: ["GET", "POST", "DELETE"],
  credentials: true,
}));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// 2. Active Routes (Where the actual work happens)
app.use('/api', apiRoutes);

// Health check (Combined your two '/' routes into one clean response)
app.get("/", (req, res) => {
  res.json({ message: "AI Caption Generator API is running 🚀" });
});

// 3. Fallback Handlers (MUST BE AT THE VERY BOTTOM)
// If the request didn't match '/api' or '/', it falls down to this 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

// If any route above throws an error, it falls down to this global error handler
app.use((err, req, res, next) => {
  console.error("Server Error:", err.stack);
  res.status(500).json({ success: false, message: "Internal server error" });
});

export default app;