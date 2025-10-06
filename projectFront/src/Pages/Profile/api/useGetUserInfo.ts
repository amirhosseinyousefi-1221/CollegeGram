import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { myAxios } from "@/Lib/myAxios";
import type { ProfileInfo } from "@/Types/Profile";
import type { APIResponse } from "@/Types/Login";

export const useGetUserInfo = (targetUsername?: string) => {
  const { usernameId } = useParams();
  const urlUsername = !usernameId
    ? localStorage.getItem("myUsername")
    : undefined;
  const username = targetUsername ?? usernameId ?? urlUsername;

  return useQuery<APIResponse<ProfileInfo>>({
    queryKey: ["getUserInfo", username],
    queryFn: async () => {
      if (!username) throw new Error("Username is required");
      const res = await myAxios.get(`/getProfileInfo/${username}`);
      return res.data;
    },
    // staleTime: 5000,
  });
};
