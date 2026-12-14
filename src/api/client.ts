import { ApiError } from './auth';

const API_URL = process.env.EXPO_PUBLIC_API_URL;

interface Options {
  method?: string;
  body?: unknown;
}

// Защищённый запрос: добавляет Bearer-токен, проверяет response.ok,
// при ошибке бросает ApiError со статусом.
export async function apiRequest<T>(
  path: string,
  token: string,
  { method = 'GET', body }: Options = {}
): Promise<T> {
  const headers: Record<string, string> = { Authorization: `Bearer ${token}` };
  if (body !== undefined) headers['Content-Type'] = 'application/json';

  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new ApiError('Нет соединения с сервером.', 0);
  }

  if (!response.ok) {
    let message = 'Ошибка сервера.';
    try {
      const data = await response.json();
      if (typeof data?.error === 'string') message = data.error;
    } catch {}
    throw new ApiError(message, response.status);
  }

  // 204 No Content: тела нет, json() вызывать нельзя
  if (response.status === 204) return undefined as T;

  return response.json() as Promise<T>;
}
