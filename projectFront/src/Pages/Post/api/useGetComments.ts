import { useQuery } from "@tanstack/react-query";
import { myAxios } from "@/Lib/myAxios";
import type { APIResponse } from "@/Types/Login";
import { useParams } from "react-router-dom";
import type { GetCommentsResponse } from "@/Types/CommentTypes";

export const useGetComments = () => {
  const { postId } = useParams();

  return useQuery<APIResponse<GetCommentsResponse>, Error>({
    queryKey: ["getComments", postId],
    queryFn: async () => {
      const res = await myAxios.post(
        "/getcomments",
        {},
        {
          params: { postId },
        }
      );
      return res.data;
    },
    enabled: !!postId,
    refetchOnWindowFocus: false,
    retry: 1,
  });
};
