
import { Palette, Box, Sun } from "lucide-react";

function SettingsPanel({
  backgroundColor,
  onBackgroundChange,
  wireframe,
  onWireframeChange,
}) {
  return (
    <aside className="flex h-full w-72 shrink-0 flex-col border-l border-slate-200 bg-white">
      <div className="border-b border-slate-200 px-5 py-5">
        <h2 className="text-base font-semibold text-slate-900">
          Properties
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          Customize your 3D viewer
        </p>
      </div>

      {/* Appearance */}
      <div className="border-b border-slate-200 p-5">
        <div className="mb-4 flex items-center gap-2">
          <Palette size={17} className="text-blue-600" />
          <h3 className="text-sm font-semibold text-slate-800">
            Appearance
          </h3>
        </div>

        <label className="mb-2 block text-xs font-medium text-slate-600">
          Background Color
        </label>

        <div className="flex items-center gap-3 rounded-lg border border-slate-200 p-2">
          <input
            type="color"
            value={backgroundColor}
            onChange={(event) =>
              onBackgroundChange(event.target.value)
            }
            className="h-9 w-10 cursor-pointer rounded border-0 bg-transparent"
          />

          <span className="text-sm font-medium uppercase text-slate-700">
            {backgroundColor}
          </span>
        </div>
      </div>

      {/* Rendering */}
      <div className="border-b border-slate-200 p-5">
        <div className="mb-4 flex items-center gap-2">
          <Box size={17} className="text-blue-600" />
          <h3 className="text-sm font-semibold text-slate-800">
            Rendering
          </h3>
        </div>

        <label className="flex cursor-pointer items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-700">
              Wireframe Mode
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Display the model's mesh structure
            </p>
          </div>

          <input
            type="checkbox"
            checked={wireframe}
            onChange={(event) =>
              onWireframeChange(event.target.checked)
            }
            className="h-4 w-4 cursor-pointer accent-blue-600"
          />
        </label>
      </div>

      {/* Lighting information */}
      <div className="p-5">
        <div className="mb-3 flex items-center gap-2">
          <Sun size={17} className="text-blue-600" />
          <h3 className="text-sm font-semibold text-slate-800">
            Lighting
          </h3>
        </div>

        <p className="text-xs leading-5 text-slate-500">
          The viewer currently uses ambient and directional lighting
          for model illumination.
        </p>
      </div>
    </aside>
  );
}

export default SettingsPanel;
