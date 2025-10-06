import type { SignupInputs } from "@/Types/Signup";
import { useMutation } from "@tanstack/react-query";
import type { SignupResponse } from "@/Types/Signup";
import { myAxios } from "@/Lib/myAxios";
export const useSignupRequest = () =>
  useMutation<SignupResponse, Error, SignupInputs>({
    mutationKey: ["loginMutate"],
    mutationFn: async (data: SignupInputs) => {
      const res = await myAxios.post("/register", data);
      return res.data;
    },
  });
