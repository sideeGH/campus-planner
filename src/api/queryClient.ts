import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query';
import { ApiError } from './auth';

// AuthProvider регистрирует сюда signOut, чтобы любой 401 завершал сессию
let unauthorizedHandler: (() => void) | null = null;

export function setUnauthorizedHandler(handler: (() => void) | null) {
  unauthorizedHandler = handler;
}

function handleError(error: unknown) {
  if (error instanceof ApiError && error.status === 401) {
    unauthorizedHandler?.();
  }
}

// Создаётся один раз на модуль, а не внутри компонента
export const queryClient = new QueryClient({
  queryCache: new QueryCache({ onError: handleError }),
  mutationCache: new MutationCache({ onError: handleError }),
  defaultOptions: { queries: { retry: false } },
});
