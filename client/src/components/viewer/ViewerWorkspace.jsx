
import { useCallback, useRef, useState } from "react";
import {
  RotateCcw,
  ZoomIn,
  ZoomOut,
  Maximize,
  Upload,
} from "lucide-react";

import ModelViewer from "./ModelViewer";
import SettingsPanel from "./SettingsPanel";

function ViewerWorkspace() {
  const [controls, setControls] = useState(null);
  const [backgroundColor, setBackgroundColor] = useState("#f8fafc");
  const [wireframe, setWireframe] = useState(false);

  const viewerContainerRef = useRef(null);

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

          <button className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700">
            <Upload size={17} />
            Upload Model
          </button>
        </div>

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
                Sample GLB Model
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
