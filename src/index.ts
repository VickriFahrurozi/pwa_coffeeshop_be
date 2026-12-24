import express from "express";
import routes from "./routes/index.js";
import cors from "cors";
import morgan from "morgan";

const app = express();

// CORS
app.use(cors({
  origin: [
        "http://localhost:3000",
        "http://localhost:8080"
  ]
}));

// Logging
app.use(
  morgan(
    process.env.NODE_ENV === "production"
      ? "combined"
      : "dev"
  )
);

// Body parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api", routes);

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    status: 404,
    message: "URL not found!"
  });
});

export default app;