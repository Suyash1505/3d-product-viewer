
import UploadedModel from "../models/UploadedModel.js";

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
