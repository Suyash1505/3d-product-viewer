import mongoose from "mongoose";
import UploadedModel from "../models/UploadedModel.js";

import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const uploadDirectory = path.resolve(__dirname, "../uploads");

// POST: Save uploaded model information
export const uploadModel = async (req, res) => {
  try {
    // Check whether a file was uploaded
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a GLB model.",
      });
    }

    const file = req.file;

    // Generate the URL used to access the uploaded model
    const fileUrl = `${req.protocol}://${req.get("host")}/uploads/${file.filename}`;

    // Save file information in MongoDB
    const uploadedModel = await UploadedModel.create({
      originalName: file.originalname,
      fileName: file.filename,
      fileUrl,
      format: "GLB",
      mimeType: file.mimetype,
      fileSize: file.size,
    });

    return res.status(201).json({
      success: true,
      message: "3D model uploaded successfully.",
      data: uploadedModel,
    });
  } catch (error) {
    console.error("Model Upload Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to save uploaded model information.",
    });
  }
};



// GET: Fetch all uploaded models
export const getAllModels = async (req, res) => {
  try {
    const models = await UploadedModel.find()
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: models.length,
      data: models,
    });
  } catch (error) {
    console.error("Get Models Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch uploaded models.",
    });
  }
};

// GET: Fetch a single model by ID
export const getModelById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid model ID.",
      });
    }

    const model = await UploadedModel.findById(id);

    if (!model) {
      return res.status(404).json({
        success: false,
        message: "Model not found.",
      });
    }

    return res.status(200).json({
      success: true,
      data: model,
    });
  } catch (error) {
    console.error("Get Model Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch model.",
    });
  }
};

// DELETE: Remove an uploaded model
export const deleteModel = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate MongoDB ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid model ID.",
      });
    }

    // Find model
    const model = await UploadedModel.findById(id);

    if (!model) {
      return res.status(404).json({
        success: false,
        message: "Model not found.",
      });
    }

    // Safely resolve the stored filename
    const fileName = path.basename(model.fileName);
    const filePath = path.resolve(uploadDirectory, fileName);

    if (path.dirname(filePath) !== uploadDirectory) {
      return res.status(400).json({
        success: false,
        message: "Invalid file path.",
      });
    }

    // Delete physical file
    try {
      await fs.unlink(filePath);
    } catch (error) {
      if (error.code !== "ENOENT") {
        throw error;
      }
    }

    // Delete MongoDB document
    await UploadedModel.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "3D model deleted successfully.",
    });
  } catch (error) {
    console.error("Delete Model Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete model.",
    });
  }
};