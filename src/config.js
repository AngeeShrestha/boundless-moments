export const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

// Uploaded images are stored as "/uploads/..." so they need the backend address in front
export const imgSrc = (url) =>
  url && url.startsWith("/uploads/") ? `${API}${url}` : url;
