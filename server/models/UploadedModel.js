
import mongoose from "mongoose";

const uploadedModelSchema = new mongoose.Schema(
  {
    originalName: {
      type: String,
      required: true,
      trim: true,
    },

    fileName: {
      type: String,
      required: true,
      unique: true,
    },

    fileUrl: {
      type: String,
      required: true,
    },

    format: {
      type: String,
      required: true,
      enum: ["GLB", "GLTF"],
    },

    mimeType: {
      type: String,
      required: true,
    },

    fileSize: {
      type: Number,
      required: true,
      min: 1,
    },
  },
  {
    timestamps: true,
  }
);

const UploadedModel = mongoose.model(
  "UploadedModel",
  uploadedModelSchema
);

export default UploadedModel;
