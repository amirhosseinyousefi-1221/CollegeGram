import { useInfiniteQuery } from "@tanstack/react-query";
import { myAxios } from "@/Lib/myAxios";

export const usePaginatedQuery = <T>({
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
      return myAxios.get(
        endpoint,
        {
          params: {
            page: pageParam,
            limit,
          },
        }
      );
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage: any) => {
      const next = lastPage?.data?.data?.posts?.nextPage;
      const total = lastPage?.data?.data?.posts?.totalPages;
      return next && next <= total ? next : undefined;
    },
  });
};
