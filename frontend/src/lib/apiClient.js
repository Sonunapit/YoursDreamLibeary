console.log(import.meta.env);
console.log("API_URL =", import.meta.env.VITE_API_URL);


const API_URL = import.meta.env.VITE_API_URL;

export async function api(path, method = "GET", body) {
  const res = await fetch(`${API_URL}/api${path}`, {
    method,
    headers: body ? { "Content-Type": "application/json" } : {},
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.message || "Server se connect nahi ho paya");
  }

  return data;
}