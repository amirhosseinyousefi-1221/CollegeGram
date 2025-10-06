import { myAxios } from "@/Lib/myAxios";
import type { APIResponse } from "@/Types/Login";
import type { searchHistoryResponse } from "@/Types/Search";
import { useQuery } from "@tanstack/react-query";

export const useGetSearchHistory = () => {
  return useQuery<APIResponse<searchHistoryResponse>, Error>({
    queryKey: ["getSearchHistory"],
    queryFn: async () => {
      const res = await myAxios.get(`/searchHistory`);
      return res.data;
    },
  });
};
