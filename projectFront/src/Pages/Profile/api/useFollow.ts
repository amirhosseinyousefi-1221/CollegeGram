import { myAxios } from "@/Lib/myAxios";
import type { APIResponse } from "@/Types/Login";
import type { FollowResponse } from "@/Types/Profile";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useFollow = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (targetUsername: string) => {
      await myAxios.post<APIResponse<FollowResponse>>("/follow", {
        targetUser: targetUsername,
      });
    },

    onMutate: async (targetUsername: string) => {
      await queryClient.cancelQueries({
        queryKey: ["getUserInfo", targetUsername],
      });
      await queryClient.cancelQueries({ queryKey: ["GetSearchedUsers"] });

      const previousData = queryClient.getQueryData([
        "getUserInfo",
        targetUsername,
      ]);

      const previousSearch = queryClient.getQueryData(["GetSearchedUsers"]);

      queryClient.setQueryData(["getUserInfo", targetUsername], (old: any) => {
        if (!old?.data) return old;
        return {
          ...old,
          data: {
            ...old.data,
            isFollowed: "followed",
            followersCount: String(Number(old.data.followersCount) + 1),
          },
        };
      });
      queryClient.setQueryData(["GetSearchedUsers"], (old: any) => {
        if (!old) return old;
        return {
          ...old,
          pages: old.pages.map((page: any) => ({
            ...page,
            data: {
              ...page.data,
              usersInfo: {
                ...page.data.usersInfo,
                data: page.data.usersInfo.data.map((user: any) =>
                  user.username === targetUsername
                    ? {
                        ...user,
                        isFollowed: "followed",
                        followersCount: String(Number(user.followersCount) + 1),
                      }
                    : user
                ),
              },
            },
          })),
        };
      });

      return { previousData, previousSearch };
    },

    onError: (_err, targetUsername, context) => {
      if (context?.previousData) {
        queryClient.setQueryData(
          ["getUserInfo", targetUsername],
          context.previousData
        );
      }
      if (context?.previousSearch) {
        queryClient.setQueryData(["GetSearchedUsers"], context.previousSearch);
      }
    },

    onSettled: (_data, _error, targetUsername) => {
      queryClient.invalidateQueries({
        queryKey: ["getUserInfo", targetUsername],
      });
    },
  });
};
