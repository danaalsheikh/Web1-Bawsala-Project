const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3001";

async function request<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const response = await fetch(
    `${API_URL}/${endpoint}`,
    options
  );

  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }

  return response.json();
}

export function getData<T>(endpoint: string): Promise<T> {
  return request<T>(endpoint);
}

export function patchData<T>(
  endpoint: string,
  data: Partial<T>
): Promise<T> {
  return request<T>(endpoint, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
}