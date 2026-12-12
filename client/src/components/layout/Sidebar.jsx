
import {
  Box,
  LayoutDashboard,
  FolderOpen,
  Settings,
  HelpCircle,
  Layers,
  ChevronDown,
} from "lucide-react";

const navigation = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "3D Workspace", icon: Box, active: true },
  { name: "My Projects", icon: FolderOpen },
  { name: "Model Library", icon: Layers },
];

function Sidebar() {
  return (
    <aside className="flex h-screen w-64 flex-col border-r border-slate-800 bg-[#101827] text-white">

      {/* Logo */}
      <div className="flex h-20 items-center gap-3 border-b border-slate-800 px-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600">
          <Box size={23} />
        </div>

        <div>
          <h1 className="text-lg font-bold tracking-wide">
            ModelStudio
          </h1>
          <p className="text-xs text-slate-400">
            3D Product Viewer
          </p>
        </div>
      </div>

      {/* Workspace selector */}
      <div className="p-4">
        <button className="flex w-full items-center justify-between rounded-lg border border-slate-700 bg-slate-800/60 p-3">
          <div className="text-left">
            <p className="text-xs text-slate-400">WORKSPACE</p>
            <p className="mt-1 text-sm font-medium">My Workspace</p>
          </div>
          <ChevronDown size={17} className="text-slate-400" />
        </button>
      </div>

      {/* Navigation */}
      <div className="flex-1 px-4 py-2">
        <p className="mb-3 px-3 text-xs font-semibold tracking-wider text-slate-500">
          MENU
        </p>

        <nav className="space-y-1">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm transition-colors ${
                  item.active
                    ? "bg-blue-600 text-white"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <Icon size={19} />
                {item.name}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom section */}
      <div className="border-t border-slate-800 p-4">
        <button className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-slate-400 hover:bg-slate-800 hover:text-white">
          <HelpCircle size={19} />
          Help & Support
        </button>

        <button className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-slate-400 hover:bg-slate-800 hover:text-white">
          <Settings size={19} />
          Settings
        </button>

        <div className="mt-4 flex items-center gap-3 rounded-lg bg-slate-800/60 p-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-500 font-semibold">
            S
          </div>

          <div>
            <p className="text-sm font-medium">My Account</p>
            <p className="text-xs text-slate-400">Free Plan</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
