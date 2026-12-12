
import { 
  RotateCcw, 
  ZoomIn, 
  ZoomOut, 
  Maximize, 
  Box,
  Upload
} from "lucide-react";

function ViewerWorkspace() {
  return (
    <div className="flex min-h-0 flex-1 flex-col bg-slate-100 p-6">
      {/* Viewer Header */}
      <div className="mb-5 flex items-center justify-between">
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

      {/* Viewer Container */}
      <div className="relative flex min-h-[450px] flex-1 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        {/* Toolbar */}
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3">
          <div>
            <p className="text-sm font-medium text-slate-800">
              Untitled Model
            </p>
            <p className="text-xs text-slate-400">
              No model loaded
            </p>
          </div>

          <div className="flex items-center gap-1">
            <button title="Rotate" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100">
              <RotateCcw size={18} />
            </button>
            <button title="Zoom in" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100">
              <ZoomIn size={18} />
            </button>
            <button title="Zoom out" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100">
              <ZoomOut size={18} />
            </button>
            <button title="Fullscreen" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100">
              <Maximize size={18} />
            </button>
          </div>
        </div>

        {/* 3D Canvas Placeholder */}
        <div className="flex flex-1 items-center justify-center bg-slate-50">
          <div className="text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <Box size={42} strokeWidth={1.5} />
            </div>

            <h3 className="mt-5 text-lg font-semibold text-slate-800">
              Your 3D workspace is ready
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Upload a GLB or GLTF model to start viewing it.
            </p>
          </div>
        </div>

        {/* Viewer Footer */}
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
  );
}

export default ViewerWorkspace;
