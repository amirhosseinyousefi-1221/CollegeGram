import { z } from "zod";

export const schema = z.object({
  emailOrUsername: z
    .string()
    .min(5, { message: "نام کاربری یا ایمیل باید حداقل ۵ کاراکتر باشد" })
    .superRefine((val, ctx) => {
      const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
      const isUsername = /^[a-zA-Z0-9@_-]+$/.test(val);

      if (!isEmail && !isUsername) {
        ctx.addIssue({
          code: "custom",
          message: "وارد کردن نام کاربری یا ایمیل با فرمت مناسب الزامی ست",
        });
      }
    }),

  password: z
    .string()
    .min(8, { message: "وارد کردن رمز عبور با فرمت مناسب الزامی ست" })
    .regex(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/, {
      message:
        "باید حداقل 8 حرف و شامل یک عدد، یک حرف بزرگ، یک حرف کوچک و یک کارکتر خاص باشد",
    }),

  rememberMe: z.boolean().optional(),
});

export interface LoginInputs {
  emailOrUsername: string;
  password: string;
}
export interface APIResponse<T> {
  status: string;
  message: string;
  data?: T;
}
export interface LoginResponse {
  accessToken: string;
  username: string;
}

export type FormFields = z.infer<typeof schema>;
