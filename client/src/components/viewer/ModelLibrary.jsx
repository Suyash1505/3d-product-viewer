
import { useEffect, useState } from "react";
import { Box, Trash2, RefreshCw } from "lucide-react";

import {
  getAllModels,
  deleteModel,
} from "../../services/modelService";

function ModelLibrary({
  onSelectModel,
  selectedModelUrl,
  onModelDeleted,
  refreshKey,
}) {
  const [models, setModels] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");

  const fetchModels = async () => {
    try {
      setIsLoading(true);
      setError("");

      const data = await getAllModels();
      setModels(data);
    } catch (error) {
      setError(error.message || "Failed to load models.");
    } finally {
      setIsLoading(false);
    }
  };

    useEffect(() => {
        fetchModels();
    }, [refreshKey]);

  const handleDelete = async (model) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${model.originalName}"?`
    );

    if (!confirmed) return;

    try {
      setDeletingId(model._id);
      setError("");

      await deleteModel(model._id);

      setModels((previousModels) =>
        previousModels.filter((item) => item._id !== model._id)
      );

      onModelDeleted?.(model);
    } catch (error) {
      setError(error.message || "Failed to delete model.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <section className="mb-5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Model Library
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Your uploaded 3D models ({models.length})
          </p>
        </div>

        <button
          onClick={fetchModels}
          disabled={isLoading}
          title="Refresh model library"
          className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 disabled:opacity-50"
        >
          <RefreshCw
            size={17}
            className={isLoading ? "animate-spin" : ""}
          />
        </button>
      </div>

      {error && (
        <p className="mb-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
          {error}
        </p>
      )}

      {isLoading ? (
        <p className="py-5 text-center text-sm text-slate-500">
          Loading models...
        </p>
      ) : models.length === 0 ? (
        <p className="py-5 text-center text-sm text-slate-500">
          No uploaded models yet. Upload a GLB model to get started.
        </p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {models.map((model) => {
            const isSelected = selectedModelUrl === model.fileUrl;

            return (
              <div
                key={model._id}
                className={`flex items-center justify-between gap-3 rounded-lg border p-3 ${
                  isSelected
                    ? "border-blue-500 bg-blue-50"
                    : "border-slate-200 bg-white"
                }`}
              >
                <button
                  onClick={() => onSelectModel(model)}
                  className="min-w-0 flex-1 text-left"
                >
                  <p className="truncate text-sm font-medium text-slate-800">
                    {model.originalName}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {(model.fileSize / (1024 * 1024)).toFixed(2)} MB
                  </p>

                  {isSelected && (
                    <span className="mt-2 inline-block text-xs font-medium text-blue-600">
                      Currently viewing
                    </span>
                  )}
                </button>

                <button
                  onClick={() => handleDelete(model)}
                  disabled={deletingId === model._id}
                  title="Delete model"
                  className="rounded-lg p-2 text-red-500 transition hover:bg-red-50 disabled:opacity-50"
                >
                  <Trash2 size={17} />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default ModelLibrary;
