import { myAxios } from "@/Lib/myAxios";
import type { BlockListResponse } from "@/Types/BlacklistAndClosefriend";
import { useQuery } from "@tanstack/react-query";

export const useGetBlockList = () => {
  return useQuery<BlockListResponse>({
    queryKey: ["getBlockList"],
    queryFn: async () => {
      const res = await myAxios.get(`/getBlockList`);
      return res.data;
    },
  });
};
