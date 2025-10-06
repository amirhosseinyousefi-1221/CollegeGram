import type { APIResponse } from "@/Types/Login";
import type { NewPostRequest, NewPostResponse } from "@/Types/Post";
import { useMutation } from "@tanstack/react-query";
import { queryClient } from "../../../App";
import { myAxios } from "@/Lib/myAxios";

export const useNewPost = () => {
  return useMutation<APIResponse<NewPostResponse>, Error, NewPostRequest>({
    mutationKey: ["createNewPost"],
    mutationFn: async ({ postImages, caption, mention, isCloseFriend }) => {
      const formData = new FormData();

      postImages.forEach((file) => {
        formData.append("postPhotos", file);
      });

      if (caption) {
        formData.append("caption", caption);
      }
      if (mention) {
        formData.append("mentionedUsers", mention);
      }
      formData.append("closefriend", isCloseFriend);

      const res = await myAxios.post<APIResponse<NewPostResponse>>(
        "/createPost",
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
      queryClient.invalidateQueries({ queryKey: ["getUserPosts"] });
    },
  });
};
