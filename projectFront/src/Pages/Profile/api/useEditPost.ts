import type { APIResponse } from "@/Types/Login";
import type { EditPostRequest, EditPostResponse } from "@/Types/Post";
import { useMutation } from "@tanstack/react-query";
import { queryClient } from "../../../App";
import { myAxios } from "@/Lib/myAxios";

export const useEditPost = (postId: string) => {
  return useMutation<APIResponse<EditPostResponse>, Error, EditPostRequest>({
    mutationKey: ["EditPost", postId],
    mutationFn: async ({
      postId,
      urls,
      images,
      caption,
      mentionedUsers,
      isCloseFriend,
    }) => {
      const formData = new FormData();

      formData.append("postId", postId);

      formData.append("urls", JSON.stringify(urls));
      if (images) {
        images.forEach((image) => {
          formData.append("postPhotos", image);
        });
      }
      if (caption) {
        formData.append("caption", caption);
      }
      if (mentionedUsers) {
        formData.append("mentionedUsers", mentionedUsers);
      }
      formData.append("closefriend", isCloseFriend);

      const res = await myAxios.post<APIResponse<EditPostResponse>>(
        "/editPost",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["getPost"] });
    },
  });
};
