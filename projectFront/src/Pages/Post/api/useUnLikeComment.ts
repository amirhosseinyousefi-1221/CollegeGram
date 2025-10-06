import { myAxios } from "@/Lib/myAxios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { IComment } from "@/Types/CommentTypes";

export const useUnLikeComment = (postId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["unLikeComment", postId],
    mutationFn: async (commentId: string) => {
      return myAxios.post(
        "/dislikecomment",
        {},
        {
          params: { commentId },
        }
      );
    },
    onMutate: async (commentId: string) => {
      await queryClient.cancelQueries({ queryKey: ["getComments", postId] });

      const previousComments = queryClient.getQueryData<IComment[]>([
        "getComments",
        postId,
      ]);

      queryClient.setQueryData<IComment[]>(["getComments", postId], (old) =>
        old?.map((comment) =>
          comment.id === commentId
            ? {
                ...comment,
                isliked: false,
                likesCount: Math.max(comment.likesCount - 1, 0),
              }
            : {
                ...comment,
                replies: comment.replies?.map((reply) =>
                  reply.id === commentId
                    ? {
                        ...reply,
                        isliked: false,
                        likesCount: Math.max(reply.likesCount - 1, 0),
                      }
                    : {
                        ...reply,
                        replies: reply.replies?.map((nested) =>
                          nested.id === commentId
                            ? {
                                ...nested,
                                isliked: false,
                                likesCount: Math.max(nested.likesCount - 1, 0),
                              }
                            : nested
                        ),
                      }
                ),
              }
        )
      );

      return { previousComments };
    },
    onError: (_err, _commentId, context) => {
      queryClient.setQueryData(
        ["getComments", postId],
        context?.previousComments
      );
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["getComments", postId] });
    },
  });
};
