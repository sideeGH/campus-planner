import { ApiError } from '../api/auth';

// Понятный пользователю текст вместо технического сообщения сервера
export function getErrorMessage(error: unknown): string {
  if (error instanceof ApiError) {
    if (error.status === 0) return 'Нет соединения с сервером. Проверьте интернет.';
    if (error.status === 400) return 'Проверьте введённые данные.';
    if (error.status === 401) return 'Сессия недействительна. Войдите снова.';
    if (error.status === 404) return 'Запись не найдена.';
    if (error.status >= 500) return 'Сервер временно недоступен. Попробуйте позже.';
  }
  return 'Что-то пошло не так. Попробуйте ещё раз.';
}
