
import express from "express";
import upload from "../middleware/uploadMiddleware.js";
import { uploadModel } from "../controllers/modelController.js";

const router = express.Router();

// POST: Upload a 3D model
router.post("/", upload.single("model"), uploadModel);

export default router;
