import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import { setupSwagger } from "./config/swagger";


const app = express();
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

app.get("/", (req, res) => {
  res.send("Server is Running!");
});

setupSwagger(app);

export default app;

