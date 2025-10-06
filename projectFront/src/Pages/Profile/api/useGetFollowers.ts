import { myAxios } from "@/Lib/myAxios";
import type { APIResponse } from "@/Types/Login";
import type { FollowersUsers } from "@/Types/Profile";
import { useQuery } from "@tanstack/react-query";

export const useGetFollowers = (username: string, isOpen: boolean) => {
  return useQuery<APIResponse<FollowersUsers>>({
    queryKey: ["GetFollowings", username],
    queryFn: async () => {
      const res = await myAxios.get(`/getFollowers/${username}`);
      return res.data;
    },
    enabled: isOpen,
  });
};
