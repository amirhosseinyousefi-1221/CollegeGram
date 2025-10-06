import { myAxios } from "@/Lib/myAxios";
import { useMutation } from "@tanstack/react-query";

export const useAcceptFollow = () => {
  return useMutation({
    mutationKey: ["acceptFollow"],
    mutationFn: async (followRequester: string) => {
      return myAxios.post("/accept", { followRequester });
    },
  });
};
