import {
  RotateCcw,
  ZoomIn,
  ZoomOut,
  Maximize,
  Upload,
} from "lucide-react";
import ModelLibrary from "./ModelLibrary";
import { saveViewerSettings } from "../../services/settingsService";

import ModelViewer from "./ModelViewer";
import SettingsPanel from "./SettingsPanel";
import { useCallback, useEffect, useRef, useState } from "react";
import { uploadModel as uploadModelToServer } from "../../services/modelService";
import { getAllModels } from "../../services/modelService";
import { getViewerSettings } from "../../services/settingsService";

function ViewerWorkspace() {

  const [modelUrl, setModelUrl] = useState(null);
  const [modelName, setModelName] = useState("Sample GLB Model");
  const [uploadError, setUploadError] = useState("");
  
  const fileInputRef = useRef(null);
  const folderInputRef = useRef(null);

  const [libraryRefreshKey, setLibraryRefreshKey] = useState(0);
  const [controls, setControls] = useState(null);
  const [backgroundColor, setBackgroundColor] = useState("#d7c9c6");
  const [wireframe, setWireframe] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const viewerContainerRef = useRef(null);

  useEffect(() => {
    const saveSettings = async () => {
      try {
        await saveViewerSettings({
          backgroundColor,
          wireframe,
        });
      } catch (error) {
        console.error("Failed to save viewer settings:", error);
      }
    };

    saveSettings();
  }, [backgroundColor, wireframe]);

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const settings = await getViewerSettings();

        if (settings) {
          setBackgroundColor(settings.backgroundColor);
          setWireframe(settings.wireframe);
        }
      } catch (error) {
        console.error("Failed to load viewer settings:", error);
      }
    };

    loadSettings();
  }, []);

  useEffect(() => {
    const loadLatestModel = async () => {
      try {
        const models = await getAllModels();

        if (models.length > 0) {
          const latestModel = models[0];

          setModelUrl(latestModel.fileUrl);
          setModelName(latestModel.originalName);
        }
      } catch (error) {
        console.error("Failed to load uploaded models:", error);
        setUploadError("Could not load your previously uploaded model.");
      }
    };

    loadLatestModel();
  }, []);

  useEffect(() => {
    if (!modelUrl) return;

    return () => {
      URL.revokeObjectURL(modelUrl);
    };
  }, [modelUrl]);

  const handleSelectModel = (model) => {
    setModelUrl(model.fileUrl);
    setModelName(model.originalName);
    setUploadError("");
  };

  const handleModelDeleted = (deletedModel) => {
    if (modelUrl === deletedModel.fileUrl) {
      setModelUrl(null);
      setModelName("Sample GLB Model");
    }
  };

  const handleControlsReady = useCallback((instance) => {
    setControls(instance);
  }, []);

  const handleReset = () => {
    if (!controls) return;

    controls.object.position.set(4, 3, 6);
    controls.target.set(0, 0, 0);
    controls.update();
  };

  const handleZoomIn = () => {
    if (!controls) return;

    const camera = controls.object;
    const direction = camera.position.clone().sub(controls.target);
    const distance = Math.max(
      controls.minDistance,
      direction.length() / 1.2
    );

    direction.setLength(distance);
    camera.position.copy(controls.target).add(direction);
    controls.update();
  };

  const handleZoomOut = () => {
    if (!controls) return;

    const camera = controls.object;
    const direction = camera.position.clone().sub(controls.target);
    const distance = Math.min(
      controls.maxDistance,
      direction.length() * 1.2
    );

    direction.setLength(distance);
    camera.position.copy(controls.target).add(direction);
    controls.update();
  };

  const handleFullscreen = async () => {
    const container = viewerContainerRef.current;

    if (!container) return;

    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await container.requestFullscreen();
      }
    } catch (error) {
      console.error("Fullscreen error:", error);
    }
  };


const handleModelUpload = async (event) => {
  const selectedFiles = Array.from(event.target.files || []);

  if (selectedFiles.length === 0) return;

  const MAX_FILE_SIZE = 50 * 1024 * 1024;
  const MAX_TOTAL_SIZE = 200 * 1024 * 1024;

  try {
    const mainFile = selectedFiles.find((file) => {
      const name = file.name.toLowerCase();
      return name.endsWith(".glb") || name.endsWith(".gltf");
    });

    if (!mainFile) {
      throw new Error("Please select a GLB file or a GLTF folder containing a .gltf file.");
    }

    if (selectedFiles.filter((file) => {
      const name = file.name.toLowerCase();
      return name.endsWith(".glb") || name.endsWith(".gltf");
    }).length !== 1) {
      throw new Error("Please select exactly one main 3D model file.");
    }

    if (selectedFiles.some((file) => file.size === 0)) {
      throw new Error("One or more selected files are empty.");
    }

    if (selectedFiles.some((file) => file.size > MAX_FILE_SIZE)) {
      throw new Error("Each file must be smaller than 50 MB.");
    }

    const totalSize = selectedFiles.reduce(
      (total, file) => total + file.size,
      0
    );

    if (totalSize > MAX_TOTAL_SIZE) {
      throw new Error("Total upload size must be less than 200 MB.");
    }

    // GLTF uploads must preserve their relative folder paths.
    if (
      mainFile.name.toLowerCase().endsWith(".gltf") &&
      selectedFiles.some((file) => !file.webkitRelativePath)
    ) {
      throw new Error("Please select the complete GLTF folder.");
    }

    setIsUploading(true);
    setUploadError("");

    const uploadedModel = await uploadModelToServer(selectedFiles);

    setModelUrl(uploadedModel.fileUrl);
    setModelName(uploadedModel.originalName);
    setLibraryRefreshKey((previous) => previous + 1);

  } catch (error) {
    console.error("Model Upload Error:", error);
    setUploadError(error.message || "Failed to upload model.");

  } finally {
    setIsUploading(false);
    event.target.value = "";
  }
};

  return (
    <div className="flex min-h-0 flex-1 bg-slate-100 p-6">
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Workspace Header */}
        <div className="mb-5 flex items-center justify-between pr-5">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              3D Model Preview
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Interact with your product in a 3D environment
            </p>
          </div>

          <>
            <input
              ref={fileInputRef}
              type="file"
              accept=".glb,model/gltf-binary"
              onChange={handleModelUpload}
              className="hidden"
            />

            <input
              ref={folderInputRef}
              type="file"
              webkitdirectory=""
              directory=""
              onChange={handleModelUpload}
              className="hidden"
            />

            <div className="flex items-center gap-2">
              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={isUploading}
                className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:opacity-60"
              >
                <Upload size={17} />
                {isUploading ? "Uploading..." : "Upload GLB"}
              </button>

              <button
                onClick={() => folderInputRef.current?.click()}
                disabled={isUploading}
                className="flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"
              >
                <Upload size={17} />
                Upload GLTF Folder
              </button>
            </div>
          </>
        </div>

        {uploadError && (
          <p className="border-b border-red-200 bg-red-50 px-5 py-2 text-sm text-red-600">
            {uploadError}
          </p>
        )}

        <ModelLibrary
          onSelectModel={handleSelectModel}
          selectedModelUrl={modelUrl}
          onModelDeleted={handleModelDeleted}
          refreshKey={libraryRefreshKey}
        />

        {/* Viewer */}
        <div
          ref={viewerContainerRef}
          className="relative flex min-h-[450px] flex-1 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
        >
          <div className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-3">
            <div>
              <p className="text-sm font-medium text-slate-800">
                Untitled Model
              </p>
              <p className="text-xs text-slate-400">
                {modelName}
              </p>
            </div>

            <div className="flex items-center gap-1">
              <button
                title="Reset camera"
                onClick={handleReset}
                disabled={!controls}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 disabled:opacity-40"
              >
                <RotateCcw size={18} />
              </button>

              <button
                title="Zoom in"
                onClick={handleZoomIn}
                disabled={!controls}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 disabled:opacity-40"
              >
                <ZoomIn size={18} />
              </button>

              <button
                title="Zoom out"
                onClick={handleZoomOut}
                disabled={!controls}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 disabled:opacity-40"
              >
                <ZoomOut size={18} />
              </button>

              <button
                title="Toggle fullscreen"
                onClick={handleFullscreen}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <Maximize size={18} />
              </button>
            </div>
          </div>

          <div className="relative min-h-0 flex-1">
            <ModelViewer
              onControlsReady={handleControlsReady}
              backgroundColor={backgroundColor}
              wireframe={wireframe}
              modelUrl={modelUrl || undefined}
            />
          </div>

          <div className="flex items-center justify-between border-t border-slate-200 bg-white px-5 py-3">
            <p className="text-xs text-slate-400">
              Supported formats: .GLB, .GLTF
            </p>
            <p className="text-xs text-slate-400">
              ModelStudio Viewer
            </p>
          </div>
        </div>
      </div>

      {/* Properties Panel */}
      <SettingsPanel
        backgroundColor={backgroundColor}
        onBackgroundChange={setBackgroundColor}
        wireframe={wireframe}
        onWireframeChange={setWireframe}
      />
    </div>
  );
}

export default ViewerWorkspace;
