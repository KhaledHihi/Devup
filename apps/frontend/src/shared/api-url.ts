const configuredApiOrigin = import.meta.env.VITE_API_ORIGIN?.trim() ?? '';

export const apiOrigin = configuredApiOrigin.replace(/\/+$/, '');

export function apiUrl(path: string) {
  const backendPath = path.replace(/^\/api(?=\/|$)/, '');

  return apiOrigin ? apiOrigin + backendPath : path;
}
