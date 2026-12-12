
import mongoose from "mongoose";

const assetSchema = new mongoose.Schema(
  {
    originalName: {
      type: String,
      required: true,
    },

    fileName: {
      type: String,
      required: true,
    },

    relativePath: {
      type: String,
      required: true,
    },

    fileUrl: {
      type: String,
      required: true,
    },

    mimeType: {
      type: String,
      required: true,
    },

    fileSize: {
      type: Number,
      required: true,
    },
  },
  { _id: false }
);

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

    assets: {
      type: [assetSchema],
      default: [],
    },

    storageDirectory: {
      type: String,
      default: null,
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
