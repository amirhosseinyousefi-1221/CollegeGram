import { myAxios } from "@/Lib/myAxios";
import type { AddcommentRequest } from "@/Types/CommentTypes";
import { useMutation } from "@tanstack/react-query";

import type { APIResponse } from "@/Types/Login";

export const useAddComment = () => {
  return useMutation<APIResponse<any>, Error, AddcommentRequest>({
    mutationKey: ["addComment"],
    mutationFn: async (payload:AddcommentRequest) => {
      const res = await myAxios.post<APIResponse<any>>("/addcomment/", payload);
      return res.data;
    },
  });
};

