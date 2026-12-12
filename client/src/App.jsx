
import Sidebar from "./components/layout/Sidebar";
import Topbar from "./components/layout/Topbar";

function App() {
  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Application */}
      <main className="flex min-w-0 flex-1 flex-col">

        {/* Top Navigation */}
        <Topbar />

        {/* Workspace Placeholder */}
        <section className="flex flex-1 items-center justify-center p-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-slate-800">
              Welcome to ModelStudio
            </h1>

            <p className="mt-3 text-slate-500">
              Your 3D product workspace is being prepared.
            </p>
          </div>
        </section>

      </main>
    </div>
  );
}

export default App;
