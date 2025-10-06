import { useInfiniteQuery, useQueryClient } from "@tanstack/react-query";
import { myAxios } from "@/Lib/myAxios";
import { useParams } from "react-router-dom";

export const usePaginatedPostsQuery = <T>({
  queryKey,
  endpoint,
  limit = 9,
}: {
  queryKey: string[];
  endpoint: string;
  limit?: number;
}) => {
  const { usernameId } = useParams();
  const qc = useQueryClient();
  const username = usernameId ?? localStorage.getItem("myUsername");
  // qc.invalidateQueries({ queryKey: ["GetUserPosts"] });
  return useInfiniteQuery<T, Error>({
    queryKey,
    queryFn: async ({ pageParam = 1 }) => {
      return myAxios.post(
        endpoint,
        { requestUsername: username },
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
