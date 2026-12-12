import API_BASE_URL from "./api";

// Fetch all uploaded models
export const getAllModels = async () => {
  const response = await fetch(`${API_BASE_URL}/api/models`);

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to fetch models.");
  }

  return result.data;
};

// Upload a new 3D model

export const uploadModel = async (files) => {
  const formData = new FormData();

  Array.from(files).forEach((file) => {
    const relativePath = file.webkitRelativePath || file.name;

    formData.append("models", file, relativePath);
  });

  const response = await fetch(`${API_BASE_URL}/api/models`, {
    method: "POST",
    body: formData,
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to upload model.");
  }

  return result.data;
};


// Delete an uploaded model
export const deleteModel = async (modelId) => {
  const response = await fetch(
    `${API_BASE_URL}/api/models/${modelId}`,
    {
      method: "DELETE",
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to delete model.");
  }

  return result;
};