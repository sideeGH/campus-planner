export interface User {
  id: string;
  login: string;
  name: string;
}

export interface LoginResponse {
  accessToken: string;
  expiresIn: number;
  user: User;
}

export interface Credentials {
  login: string;
  password: string;
}

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

const API_URL = process.env.EXPO_PUBLIC_API_URL;

async function request<T>(path: string, init: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, init);
  } catch {
    throw new ApiError('Нет соединения с сервером.', 0);
  }

  if (!response.ok) {
    let message = 'Ошибка сервера.';
    try {
      const body = await response.json();
      if (typeof body?.error === 'string') message = body.error;
    } catch {}
    throw new ApiError(message, response.status);
  }

  return response.json() as Promise<T>;
}

export function signIn(credentials: Credentials): Promise<LoginResponse> {
  return request<LoginResponse>('/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  });
}

export async function getCurrentUser(token: string): Promise<User> {
  const body = await request<{ user: User }>('/auth/me', {
    headers: { Authorization: `Bearer ${token}` },
  });
  return body.user;
}
