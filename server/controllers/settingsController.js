
import ViewerSettings from "../models/ViewerSettings.js";

// GET: Fetch viewer settings
export const getSettings = async (req, res) => {
  try {
    let settings = await ViewerSettings.findOne({
      workspaceId: "default",
    });

    // Create default settings if none exist
    if (!settings) {
      settings = await ViewerSettings.create({
        workspaceId: "default",
      });
    }

    return res.status(200).json({
      success: true,
      data: settings,
    });
  } catch (error) {
    console.error("Get Settings Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch viewer settings.",
    });
  }
};

// PUT: Save or update viewer settings
export const saveSettings = async (req, res) => {
  try {
    const { backgroundColor, wireframe } = req.body;

    if (
      backgroundColor !== undefined &&
      !/^#[0-9A-Fa-f]{6}$/.test(backgroundColor)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid background color.",
      });
    }

    if (
      wireframe !== undefined &&
      typeof wireframe !== "boolean"
    ) {
      return res.status(400).json({
        success: false,
        message: "Wireframe must be a boolean.",
      });
    }

    if (
      backgroundColor === undefined &&
      wireframe === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: "At least one setting must be provided.",
      });
    }

    const updateData = {};

    if (backgroundColor !== undefined) {
      updateData.backgroundColor = backgroundColor;
    }

    if (wireframe !== undefined) {
      updateData.wireframe = wireframe;
    }

    const settings = await ViewerSettings.findOneAndUpdate(
      { workspaceId: "default" },
      { $set: updateData },
      {
        returnDocument: "after",
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      }
    );

    return res.status(200).json({
      success: true,
      message: "Viewer settings saved successfully.",
      data: settings,
    });
  } catch (error) {
    console.error("Save Settings Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to save viewer settings.",
    });
  }
};
