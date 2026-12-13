import mongoose from "mongoose";
import UploadedModel from "../models/UploadedModel.js";

import fs from "fs/promises";
import path from "path";

import { fileURLToPath } from "url";
import { randomUUID } from "crypto";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const uploadDirectory = path.resolve(__dirname, "../uploads");

// POST: Save uploaded model information
export const uploadModel = async (req, res) => {
    const uploadedFiles = req.files || [];
    let storageDirectory = null;

    try {
        if (uploadedFiles.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Please upload a GLB or GLTF model.",
            });
        }

        // Find the main model file
        const mainFile = uploadedFiles.find((file) => {
            const extension = path.extname(file.originalname).toLowerCase();
            return extension === ".glb" || extension === ".gltf";
        });

        if (!mainFile) {
            throw new Error("A GLB or GLTF main model file is required.");
        }

        const format = path.extname(mainFile.originalname)
            .slice(1)
            .toUpperCase();

        // Validate GLTF dependencies before storing the model
        if (format === "GLTF") {
            await validateGltfDependencies(mainFile, uploadedFiles);
        }

        // Create a unique directory for this model
        storageDirectory = randomUUID();
        const modelDirectory = path.join(uploadDirectory, storageDirectory);

        await fs.mkdir(modelDirectory, { recursive: true });

        // Move uploaded files into the model directory
        const assets = [];

        for (const file of uploadedFiles) {
            const originalName = getSafeRelativePath(file.originalname);
            const destination = path.resolve(modelDirectory, originalName);

            if (!destination.startsWith(`${modelDirectory}${path.sep}`)) {
                throw new Error("Invalid uploaded file path.");
            }

            await fs.mkdir(path.dirname(destination), { recursive: true });

            await fs.rename(file.path, destination);

            const encodedPath = originalName
                .split("/")
                .map((segment) => encodeURIComponent(segment))
                .join("/");

            const protocol = req.get("x-forwarded-proto") || req.protocol;

            const fileUrl =
                `${protocol}://${req.get("host")}` +
                `/uploads/${storageDirectory}/${encodedPath}`;
            if (file !== mainFile) {
                assets.push({
                    originalName,
                    fileName: originalName,
                    relativePath: originalName,
                    fileUrl,
                    mimeType: file.mimetype,
                    fileSize: file.size,
                });
            }
        }

        const mainFileName = getSafeRelativePath(mainFile.originalname);

        const encodedMainPath = mainFileName
            .split("/")
            .map((segment) => encodeURIComponent(segment))
            .join("/");

        protocol = req.get("x-forwarded-proto") || req.protocol;

        const mainFileUrl =
            `${protocol}://${req.get("host")}` +
            `/uploads/${storageDirectory}/${encodedMainPath}`;

        const totalFileSize = uploadedFiles.reduce(
            (total, file) => total + file.size,
            0
        );

        const uploadedModel = await UploadedModel.create({
            originalName: mainFileName,
            fileName: mainFileName,
            fileUrl: mainFileUrl,
            format,
            mimeType: mainFile.mimetype,
            fileSize: totalFileSize,
            assets,
            storageDirectory,
        });

        return res.status(201).json({
            success: true,
            message: "3D model uploaded successfully.",
            data: uploadedModel,
        });
    } catch (error) {
        console.error("Model Upload Error:", error);

        // Clean up files if the upload fails
        // Clean up temporary files and partially created model directory
        await Promise.all(
            uploadedFiles.map(async (file) => {
                try {
                    await fs.unlink(file.path);
                } catch (cleanupError) {
                    if (cleanupError.code !== "ENOENT") {
                        console.error("Temporary file cleanup error:", cleanupError);
                    }
                }
            })
        );

        if (typeof storageDirectory !== "undefined" && storageDirectory) {
            try {
                await fs.rm(
                    path.join(uploadDirectory, storageDirectory),
                    {
                        recursive: true,
                        force: true,
                    }
                );
            } catch (cleanupError) {
                console.error("Model directory cleanup error:", cleanupError);
            }
        }

        return res.status(500).json({
            success: false,
            message: error.message || "Failed to upload 3D model.",
        });
    }
};

const getSafeRelativePath = (originalName) => {
    const normalized = originalName
        .replace(/\\/g, "/")
        .replace(/^\/+/, "");

    const parts = normalized.split("/");

    if (
        parts.some(
            (part) =>
                !part ||
                part === "." ||
                part === ".." ||
                part.includes(":")
        )
    ) {
        throw new Error("Invalid uploaded file path.");
    }

    return parts.join("/");
};


const validateGltfDependencies = async (mainFile, uploadedFiles) => {
    // Read and parse the GLTF JSON
    let gltf;

    try {
        const content = await fs.readFile(mainFile.path, "utf8");
        gltf = JSON.parse(content);
    } catch {
        throw new Error("The GLTF file contains invalid JSON.");
    }

    // Collect external resources referenced by the GLTF
    const references = [
        ...(gltf.buffers || []).map((item) => item.uri),
        ...(gltf.images || []).map((item) => item.uri),
    ].filter((uri) => uri && !uri.startsWith("data:"));

    // Build a set of uploaded relative paths
    const uploadedPaths = new Set(
        uploadedFiles.map((file) => getSafeRelativePath(file.originalname))
    );

    const mainPath = getSafeRelativePath(mainFile.originalname);
    const mainDirectory = path.posix.dirname(mainPath);

    for (const reference of references) {
        let decodedReference;

        try {
            decodedReference = decodeURIComponent(reference);
        } catch {
            throw new Error("GLTF contains an invalid asset reference.");
        }

        // External network references are not local upload dependencies.
        if (/^(https?:)?\/\//i.test(decodedReference)) {
            continue;
        }

        if (
            decodedReference.startsWith("/") ||
            decodedReference.includes("\\") ||
            decodedReference.includes("?") ||
            decodedReference.includes("#")
        ) {
            throw new Error("GLTF contains an invalid asset path.");
        }

        const resolvedPath = path.posix.normalize(
            path.posix.join(mainDirectory, decodedReference)
        );

        if (
            resolvedPath === ".." ||
            resolvedPath.startsWith("../") ||
            !uploadedPaths.has(resolvedPath)
        ) {
            throw new Error(
                `Missing GLTF dependency: ${decodedReference}`
            );
        }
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

        // Delete the complete model directory for newer uploads
        if (model.storageDirectory) {
            const modelDirectory = path.resolve(
                uploadDirectory,
                path.basename(model.storageDirectory)
            );

            if (
                path.dirname(modelDirectory) !== uploadDirectory
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid storage directory.",
                });
            }

            await fs.rm(modelDirectory, {
                recursive: true,
                force: true,
            });
        } else {
            // Support older GLB records stored directly in uploads/
            const fileName = path.basename(model.fileName);
            const filePath = path.resolve(uploadDirectory, fileName);

            await fs.unlink(filePath).catch((error) => {
                if (error.code !== "ENOENT") {
                    throw error;
                }
            });
        }

        await UploadedModel.findByIdAndDelete(id);

        return res.status(200).json({
            success: true,
            message: "3D model and associated assets deleted successfully.",
        });
    } catch (error) {
        console.error("Delete Model Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to delete model.",
        });
    }
};
