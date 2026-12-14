const apiBase = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.trim().replace(/\/$/, "");

export const hasCatalogApi = Boolean(apiBase);

export async function getJson<T>(path: string): Promise<T> {
  const response = await fetch(`${apiBase}${path}`);
  if (!response.ok) throw new Error(`Movie API returned HTTP ${response.status}.`);
  return response.json() as Promise<T>;
}
