
import multer from "multer";
import path from "path";
import { randomUUID } from "crypto";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const uploadDirectory = path.resolve(__dirname, "../uploads");

// Configure file storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDirectory);
  },

  filename: (req, file, cb) => {
    const extension = path.extname(file.originalname).toLowerCase();
    const uniqueName = `${randomUUID()}${extension}`;

    cb(null, uniqueName);
  },
});

// Allowed file extensions
const allowedExtensions = [
  ".glb",
  ".gltf",
  ".bin",
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
  ".txt",
];

// Validate uploaded files

const fileFilter = (req, file, cb) => {
  const normalizedName = file.originalname.replace(/\\/g, "/");
  const fileName = path.posix.basename(normalizedName);

  // Ignore macOS metadata files
  if (
    fileName === ".DS_Store" ||
    normalizedName.includes("__MACOSX/") ||
    fileName.startsWith("._")
  ) {
    return cb(null, false);
  }

  const extension = path.posix.extname(fileName).toLowerCase();

  if (!allowedExtensions.includes(extension)) {
    return cb(
      new Error(
        `Unsupported file type: "${fileName}" (${extension || "no extension"}).`
      )
    );
  }

  cb(null, true);
};


// Configure Multer
const upload = multer({
  storage,
  fileFilter,
  preservePath: true,
  limits: {
    fileSize: 100 * 1024 * 1024,
    files: 100,
    fieldNameSize: 200,
  },
});

export default upload;
