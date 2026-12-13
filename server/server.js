
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import settingsRoutes from "./routes/settingsRoutes.js";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";

import modelRoutes from "./routes/modelRoutes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

const app = express();

// Trust Render's reverse proxy to detect HTTPS
app.set("trust proxy", 1);

app.use(cors());
app.use(express.json());
app.use("/api/settings", settingsRoutes);
app.use("/api/models", modelRoutes);
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "3D Product Viewer API is running!",
  });
});

// Centralized Error Handling Middleware
app.use((err, req, res, next) => {
  console.error("API Error:", err);

  // Handle Multer errors
  if (err instanceof multer.MulterError) {
    let message = "File upload failed.";

    switch (err.code) {
      case "LIMIT_FILE_SIZE":
        message = "File size exceeds the maximum allowed limit of 50 MB.";
        break;

      case "LIMIT_FILE_COUNT":
        message = "Too many files uploaded. Maximum allowed is 100.";
        break;

      case "LIMIT_UNEXPECTED_FILE":
        message = "Unexpected file field in upload request.";
        break;

      default:
        message = err.message;
    }

    return res.status(400).json({
      success: false,
      message,
    });
  }

  // Handle custom file validation errors
  if (err) {
    return res.status(400).json({
      success: false,
      message: err.message || "Something went wrong.",
    });
  }

  next();
});

const PORT = process.env.PORT || 5001;

const startServer = async () => {
  await connectDB();

    app.listen(PORT, "0.0.0.0", () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();
