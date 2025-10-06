import { useInfiniteQuery } from "@tanstack/react-query";
import { myAxios } from "@/Lib/myAxios";

export const usePaginatedQueryForNotif = <T>({
  queryKey,
  endpoint,
  limit = 9,
}: {
  queryKey: string[];
  endpoint: string;
  limit?: number;
}) => {
  return useInfiniteQuery<T, Error>({
    queryKey,
    queryFn: async ({ pageParam = 1 }) => {
      return myAxios.get(endpoint, {
        params: {
          page: pageParam,
          limit,
        },
      });
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage: any) => {
      const next = lastPage?.data.data?.nextPage;
      const total = lastPage?.data?.data.totalPages;
      console.log("Pagination Debug → nextPage:", next, "totalPages:", total);
      console.log("Full lastPage response:", lastPage);
      return next && next <= total ? next : undefined;
    },
  });
};
