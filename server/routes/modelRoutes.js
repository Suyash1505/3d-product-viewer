import express from "express";
import upload from "../middleware/uploadMiddleware.js";

import {
  uploadModel,
  getAllModels,
  getModelById,
  deleteModel,
} from "../controllers/modelController.js";

const router = express.Router();

// Upload a new 3D model
router.post("/", upload.single("model"), uploadModel);

// Fetch all uploaded models
router.get("/", getAllModels);

// Fetch one model by ID
router.get("/:id", getModelById);

// Delete an uploaded model
router.delete("/:id", deleteModel);

export default router;