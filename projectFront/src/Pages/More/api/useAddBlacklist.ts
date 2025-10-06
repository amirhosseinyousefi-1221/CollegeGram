import { useMutation, useQueryClient } from "@tanstack/react-query";
import { myAxios } from "@/Lib/myAxios";
import type {
  BlockOrCloseReq,
  BlockOrCloseRes,
} from "@/Types/BlacklistAndClosefriend";

export const useAddBlacklist = () => {
  const qc = useQueryClient();
  return useMutation<BlockOrCloseRes, Error, BlockOrCloseReq>({
    mutationFn: async (data) => {
      const res = await myAxios.post("/addBlockList", data);
      return res.data;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["getBlockList"] });
    },
  });
};
