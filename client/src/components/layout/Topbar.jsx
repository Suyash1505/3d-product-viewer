
import {
  Search,
  Bell,
  Share2,
  ChevronDown,
} from "lucide-react";

function Topbar() {
  return (
    <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-8">

      {/* Left section */}
      <div>
        <div className="flex items-center gap-2 text-sm text-slate-400">
          <span>Workspace</span>
          <span>/</span>
          <span className="text-slate-700">3D Viewer</span>
        </div>

        <h2 className="mt-1 text-lg font-semibold text-slate-900">
          Product Workspace
        </h2>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-4">

        <button className="rounded-lg p-2 text-slate-500 hover:bg-slate-100">
          <Search size={20} />
        </button>

        <button className="relative rounded-lg p-2 text-slate-500 hover:bg-slate-100">
          <Bell size={20} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-blue-500" />
        </button>

        <button className="flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
          <Share2 size={16} />
          Share
        </button>

        <button className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
          Export
          <ChevronDown size={16} />
        </button>

      </div>
    </header>
  );
}

export default Topbar;
