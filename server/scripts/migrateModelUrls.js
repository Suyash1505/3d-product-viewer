
import dotenv from "dotenv";
import mongoose from "mongoose";
import UploadedModel from "../models/UploadedModel.js";

dotenv.config();

const migrateModelUrls = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    console.log("MongoDB connected.");

    const models = await UploadedModel.find();

    let updatedModels = 0;
    let updatedAssets = 0;

    for (const model of models) {
      let modelChanged = false;

      // Fix the main model URL
      if (model.fileUrl.startsWith("http://")) {
        model.fileUrl = model.fileUrl.replace(/^http:\/\//, "https://");
        modelChanged = true;
      }

      // Fix external asset URLs
      for (const asset of model.assets) {
        if (asset.fileUrl.startsWith("http://")) {
          asset.fileUrl = asset.fileUrl.replace(
            /^http:\/\//,
            "https://"
          );

          updatedAssets++;
          modelChanged = true;
        }
      }

      if (modelChanged) {
        await model.save();
        updatedModels++;
      }
    }

    const remainingHttpModels = await UploadedModel.countDocuments({
  fileUrl: /^http:\/\//
});

const remainingHttpAssets = await UploadedModel.countDocuments({
  "assets.fileUrl": /^http:\/\//
});

console.log("Remaining HTTP model URLs:", remainingHttpModels);
console.log("Remaining HTTP asset URLs:", remainingHttpAssets);

    console.log("Migration completed successfully.");
    console.log("Updated model records:", updatedModels);
    console.log("Updated asset URLs:", updatedAssets);
  } catch (error) {
    console.error("Migration failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

migrateModelUrls();
