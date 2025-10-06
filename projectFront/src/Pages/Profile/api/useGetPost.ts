import { myAxios } from "@/Lib/myAxios";
import type { APIResponse } from "@/Types/Login";
import type { GetPostResponse } from "@/Types/Post";
import { useQuery } from "@tanstack/react-query";
export const useGetPost = (postId: string, isOpen: boolean) => {
  return useQuery<APIResponse<GetPostResponse>>({
    queryKey: ["post", postId],
    queryFn: async () => {
      const res = await myAxios.post("/getSinglePost", { postId: `${postId}` });
      return res.data;
    },
    enabled: isOpen,
    staleTime: 3 * 60 * 1000,
  });
};

export const useGetPostPage = (postId: string | undefined) => {
  return useQuery<APIResponse<GetPostResponse>>({
    queryKey: ["post", postId],
    queryFn: async () => {
      const res = await myAxios.post("/getSinglePost", { postId: `${postId}` });
      return res.data;
    },
  });
};
