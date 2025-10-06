import { myAxios } from "@/Lib/myAxios";
import type { APIResponse } from "@/Types/Login";
import type { searchSuggestionResponse } from "@/Types/Search";
import { useQuery } from "@tanstack/react-query";

export const useGetSearchSuggestions = (userSearchQuery: string) => {
  return useQuery<APIResponse<searchSuggestionResponse>, Error>({
    queryKey: ["getSearchSuggestions", userSearchQuery],
    queryFn: async () => {
      const res = await myAxios.get<APIResponse<searchSuggestionResponse>>(
        `/suggestedUsers`,
        {
          params: { userSearchQuery },
        }
      );
      return res.data;
    },
    enabled: !!userSearchQuery,
    staleTime: 0,
  });
};
