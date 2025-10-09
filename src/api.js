// ✅ replace with CRA-compatible syntax:
const API = process.env.REACT_APP_BACKEND_URL
  ? `${process.env.REACT_APP_BACKEND_URL}/api`
  : "http://127.0.0.1:8000/api";

console.log("🌍 API endpoint:", API);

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
