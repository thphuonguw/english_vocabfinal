import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import { setupSwagger } from "./config/swagger";
import { errorHandler, notFound } from "./middleware/errorHandler";

// Import routes
import authRoutes from "./routes/auth";
import vocabularyRoutes from "./routes/vocabulary";

const app = express();

// Middleware
app.use(express.json());
app.use(helmet());
app.use(cookieParser());

const allowedOrigins = [
  'http://localhost:3000',
];

app.use(cors({
  origin: function(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true
}));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/vocabulary", vocabularyRoutes);

app.get("/", (req, res) => {
  res.send("English Vocabulary API Server is Running!");
});

// Handle favicon requests
app.get("/favicon.ico", (req, res) => {
  res.status(204).end();
});

// Setup Swagger documentation
setupSwagger(app);

// Error handling middleware
app.use(notFound);
app.use(errorHandler);

export default app;

