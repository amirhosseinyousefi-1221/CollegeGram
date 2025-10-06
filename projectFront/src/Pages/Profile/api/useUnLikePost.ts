import { myAxios } from "@/Lib/myAxios";
import type { GetPostResponse } from "@/Types/Post";
import { useMutation, useQueryClient } from "@tanstack/react-query";

const useUnLikePost = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (postId: string) => {
      await myAxios.post(`/dislike`, { postId: `${postId}` });
    },

    onMutate: async (postId: string) => {
      await queryClient.cancelQueries({ queryKey: ["post", postId] });
      await queryClient.cancelQueries({ queryKey: ["GetExplorePosts"] });

      const previousPost = queryClient.getQueryData<{ data: GetPostResponse }>([
        "post",
        postId,
      ]);
      const previousExplore = queryClient.getQueryData<any>([
        "GetExplorePosts",
      ]);

      queryClient.setQueryData(["post", postId], (old: any) => {
        if (!old?.data) return old;
        return {
          ...old,
          data: {
            ...old.data,
            isLiked: false,
            likeCount: Math.max(0, old.data.likeCount - 1),
          },
        };
      });

      queryClient.setQueryData(["GetExplorePosts"], (old: any) => {
        if (!old) return old;
        return {
          ...old,
          pages: old.pages.map((page: any) => ({
            ...page,
            data: {
              ...page.data,
              data: {
                ...page.data.data,
                posts: {
                  ...page.data.data.posts,
                  data: page.data.data.posts.data.map((p: any) =>
                    p.postId === postId
                      ? {
                          ...p,
                          isLiked: false,
                          likeCount: Math.max(0, p.likeCount - 1),
                        }
                      : p
                  ),
                },
              },
            },
          })),
        };
      });

      return { previousPost, previousExplore };
    },

    onError: (_err, postId, ctx) => {
      if (ctx?.previousPost)
        queryClient.setQueryData(["post", postId], ctx.previousPost);
      if (ctx?.previousExplore)
        queryClient.setQueryData(["GetExplorePosts"], ctx.previousExplore);
    },

    onSettled: (postId) => {
      queryClient.invalidateQueries({ queryKey: ["post", postId] });
      queryClient.invalidateQueries({ queryKey: ["GetExplorePosts"] });
    },
  });
};

export default useUnLikePost;
