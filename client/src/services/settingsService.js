import API_BASE_URL from "./api";

// Fetch saved viewer settings
export const getViewerSettings = async () => {
  const response = await fetch(`${API_BASE_URL}/api/settings`);

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to fetch viewer settings.");
  }

  return result.data;
};

// Save viewer settings
export const saveViewerSettings = async (settings) => {
  const response = await fetch(`${API_BASE_URL}/api/settings`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(settings),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to save viewer settings.");
  }

  return result.data;
};