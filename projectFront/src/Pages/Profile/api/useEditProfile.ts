import type { EditProfileRequest, EditProfileResponse } from "@/Types/Profile";
import { useMutation } from "@tanstack/react-query";
import type { APIResponse } from "@/Types/Login";
import { queryClient } from "@/App";
import { myAxios } from "@/Lib/myAxios";
import { toast } from "sonner";

export const useEditProfile = () => {
  return useMutation<
    APIResponse<EditProfileResponse>,
    Error,
    EditProfileRequest
  >({
    mutationKey: ["editUserInfo"],
    mutationFn: async (data) => {
      const res = await myAxios.post(`/Profile/editProfile`, data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      console.log(data);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["getUserInfo"] });
      toast.success("ویرایش پروفایل موفقیت آمیز بود", {
        style: {
          backgroundColor: "#4CAF50", // Green
          color: "white",
          border: 0,
        },
      });
    },
  });
};
