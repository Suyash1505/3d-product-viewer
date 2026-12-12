
import mongoose from "mongoose";

const viewerSettingsSchema = new mongoose.Schema(
  {
    workspaceId: {
      type: String,
      default: "default",
      unique: true,
      trim: true,
    },

    backgroundColor: {
      type: String,
      default: "#f8fafc",
      match: /^#[0-9A-Fa-f]{6}$/,
    },

    wireframe: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

const ViewerSettings = mongoose.model(
  "ViewerSettings",
  viewerSettingsSchema
);

export default ViewerSettings;
