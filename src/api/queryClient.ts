import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query';
import { ApiError } from './auth';


let unauthorizedHandler: (() => void) | null = null;

export function setUnauthorizedHandler(handler: (() => void) | null) {
  unauthorizedHandler = handler;
}

function handleError(error: unknown) {
  if (error instanceof ApiError && error.status === 401) {
    unauthorizedHandler?.();
  }
}

export const queryClient = new QueryClient({
  queryCache: new QueryCache({ onError: handleError }),
  mutationCache: new MutationCache({ onError: handleError }),
  defaultOptions: { queries: { retry: false } },
});
