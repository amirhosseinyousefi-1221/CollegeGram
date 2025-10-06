import { myAxios } from "@/Lib/myAxios";
import type { CloseListResponse } from "@/Types/BlacklistAndClosefriend";
import { useQuery } from "@tanstack/react-query";

export const useGetClosefriendList = () => {
  return useQuery<CloseListResponse>({
    queryKey: ["getClosefriendList"],
    queryFn: async () => {
      const res = await myAxios.get(`/getCloseFriend`);
      return res.data;
    },
  });
};
