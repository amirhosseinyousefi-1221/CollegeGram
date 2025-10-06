import { myAxios } from "@/Lib/myAxios";
import { useMutation } from "@tanstack/react-query";

export const useRejectFollow = () => {
  return useMutation({
    mutationKey: ["rejectFollow"],
    mutationFn: async (followRequester: string) => {
      return myAxios.post("/reject", { followRequester });
    },
  });
};
