import { useInfiniteQuery } from "@tanstack/react-query";
import { myAxios } from "@/Lib/myAxios";
import type { ResponseKey } from "@/Types/Search";

export const usePaginatedQuerySearch = <T>({
  queryKey,
  endpoint,
  limit,
  query,
  responseKey,
}: {
  queryKey: string[];
  endpoint: string;
  limit?: number;
  query: Record<string, string>;
  responseKey: ResponseKey;
}) => {
  return useInfiniteQuery<T, Error>({
    queryKey,
    queryFn: async ({ pageParam = 1 }) => {
      const response = await myAxios.get(endpoint, {
        params: {
          page: pageParam,
          limit,
          ...query,
        },
      });
      return response.data as T;
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage: any) => {
      const next = lastPage?.data?.[responseKey].nextPage;
      const total = lastPage?.data?.[responseKey].totalPages;
      return next && next <= total ? next : undefined;
    },
    
  });
};
