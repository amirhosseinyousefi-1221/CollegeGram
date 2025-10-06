import type { APIResponse, LoginInputs, LoginResponse } from "@/Types/Login";
import { useMutation } from "@tanstack/react-query";
import { myAxios } from "@/Lib/myAxios";

export const useLoginApi = () =>
  useMutation<APIResponse<LoginResponse>, Error, LoginInputs>({
    mutationKey: ["loginMutate"],
    mutationFn: async (data: LoginInputs) => {
      const res = await myAxios.post("/login", data);
      return res.data;
    },
    
  });
