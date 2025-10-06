import { myAxios } from "@/Lib/myAxios";
import type { GetPostResponse } from "@/Types/Post";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useLikePost = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (postId: string) => {
      await myAxios.post(`/like`, { postId: `${postId}` });
    },

    onMutate: async (postId: string) => {
      // Cancel outgoing queries for this post + explore feed
      await queryClient.cancelQueries({ queryKey: ["post", postId] });
      await queryClient.cancelQueries({ queryKey: ["GetExplorePosts"] });

      // Snapshot previous state
      const previousPost = queryClient.getQueryData<{ data: GetPostResponse }>([
        "post",
        postId,
      ]);
      const previousExplore = queryClient.getQueryData<any>([
        "GetExplorePosts",
      ]);

      // Optimistically update single post
      queryClient.setQueryData(["post", postId], (old: any) => {
        if (!old?.data) return old;
        return {
          ...old,
          data: {
            ...old.data,
            isLiked: !old.data.isLiked,
            likeCount: old.data.isLiked
              ? Math.max(0, old.data.likeCount - 1)
              : old.data.likeCount + 1,
          },
        };
      });

      // Optimistically update explore feed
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
                          isLiked: !p.isLiked,
                          likeCount: p.isLiked
                            ? Math.max(0, p.likeCount - 1)
                            : p.likeCount + 1,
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

    onError: (_error, postId, context) => {
      if (context?.previousPost) {
        queryClient.setQueryData(["post", postId], context.previousPost);
      }
      if (context?.previousExplore) {
        queryClient.setQueryData(["GetExplorePosts"], context.previousExplore);
      }
    },

    onSettled: (postId) => {
      queryClient.invalidateQueries({ queryKey: ["post", postId] });
      queryClient.invalidateQueries({ queryKey: ["GetExplorePosts"] });
    },
  });
};
