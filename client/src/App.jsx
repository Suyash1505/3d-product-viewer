
import Sidebar from "./components/layout/Sidebar";
import Topbar from "./components/layout/Topbar";
import ViewerWorkspace from "./components/viewer/ViewerWorkspace";

function App() {
  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <Sidebar />

      <main className="flex min-w-0 flex-1 flex-col">
        <Topbar />
        <ViewerWorkspace />
      </main>
    </div>
  );
}

export default App;
