import { myAxios } from "@/Lib/myAxios";
import type { APIResponse } from "@/Types/Login";
import type { NewNotifsResponse } from "@/Types/Notifications";
import { useQuery } from "@tanstack/react-query";

export const useGetUnReadCounts = () => {
  return useQuery({
    queryKey: [],
    queryFn: async () => {
      const res = await myAxios.get<APIResponse<NewNotifsResponse>>(
        `/newnotification`
      );
      return res.data;
    },
    refetchOnWindowFocus: true,
    staleTime: 3000,
  });
};
