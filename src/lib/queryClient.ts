import { DefaultOptions, QueryClient } from "@tanstack/react-query";
import { ApiError } from "./api";

const defaultQueryOptions: DefaultOptions = {
  queries: {
    staleTime: 1000 * 60 * 5,
    retry: (_, error: unknown) => {
      if (error instanceof ApiError) {
        if (error.statusCode >= 400 && error.statusCode < 500) return false;
        return true;
      }
      return true;
    },
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
    refetchOnMount: false,
    refetchOnWindowFocus: false,
  },
};

export function createQueryClient(options?: DefaultOptions) {
  return new QueryClient({
    defaultOptions: { ...defaultQueryOptions, ...options },
  });
}
