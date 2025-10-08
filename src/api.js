// ✅ Define your backend base URL (from .env or local fallback)
const API = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";
export default API;

// ✅ Example: register a coach
export async function registerCoach(formData) {
  try {
    const response = await fetch(`${API_BASE_URL}/api/coaches/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    if (!response.ok) {
      throw new Error("Registration failed");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Registration error:", error);
    throw error;
  }
}
