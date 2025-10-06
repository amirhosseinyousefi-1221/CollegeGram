import { myAxios } from "@/Lib/myAxios";
import type { APIResponse } from "@/Types/Login";
import type { FollowingsUsers } from "@/Types/Profile";
import { useQuery } from "@tanstack/react-query";

export const useGetFollowings = (username: string, isOpen: boolean) => {
  return useQuery<APIResponse<FollowingsUsers>>({
    queryKey: ["GetFollowings", username],
    queryFn: async () => {
      const res = await myAxios.get(`/getFollowings/${username}`);
      return res.data;
    },
    enabled: isOpen,
  });
};
