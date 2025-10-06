import { myAxios } from "@/Lib/myAxios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { IComment } from "@/Types/CommentTypes";

export const useLikeComment = (postId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["likeComment", postId],
    mutationFn: async (commentId: string) => {
      return myAxios.post(
        "/likecomment",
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
                isliked: true,
                likesCount: comment.likesCount + 1,
              }
            : {
                ...comment,
                replies: comment.replies?.map((reply) =>
                  reply.id === commentId
                    ? {
                        ...reply,
                        isliked: true,
                        likesCount: reply.likesCount + 1,
                      }
                    : {
                        ...reply,
                        replies: reply.replies?.map((nested) =>
                          nested.id === commentId
                            ? {
                                ...nested,
                                isliked: true,
                                likesCount: nested.likesCount + 1,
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
