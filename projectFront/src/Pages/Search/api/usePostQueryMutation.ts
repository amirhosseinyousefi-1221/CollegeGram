import { myAxios } from "@/Lib/myAxios";
import type { APIResponse } from "@/Types/Login";
import type { PostUserQuery, SearchQuery } from "@/Types/Search";
import { useMutation } from "@tanstack/react-query";

export const usePostQueryMutation = () => {
  return useMutation<APIResponse<PostUserQuery>, Error, SearchQuery>({
    mutationKey: ["PostUserQuery"],
    mutationFn: async (searchQuery) => {
      const res = await myAxios.post("/saveSearchedQuery", {
        searchQuery: searchQuery,
      });
      return res.data;
    },
  });
};
