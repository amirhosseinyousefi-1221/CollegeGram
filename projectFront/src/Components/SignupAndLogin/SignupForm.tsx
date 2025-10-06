import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card";
import { Label } from "@/Components/ui/label";
import { Input } from "@/Components/ui/input";
import { Button } from "@/Components/ui/button";
import { Eye, EyeOff, Mail, User } from "lucide-react";
import clsx from "clsx";
import errorIcon from "@/Assets/Images/errorIcon.svg";
import { schema } from "@/Types/Signup";
import type { FormFields } from "@/Types/Signup";
import { useSignupRequest } from "@/Pages/SignupAndLogin/api/useSignupRequest";
import { useLoginSignupStore } from "@/Stores/LoginAndSignupStore";
import { toast } from "sonner";

export default function SignupForm() {
  const [showPwd, setShowPwd] = useState(false);
  const [showPwd2, setShowPwd2] = useState(false);
  const setPageState = useLoginSignupStore((state) => state.setpageState);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid, touchedFields },
  } = useForm<FormFields>({
    resolver: zodResolver(schema),
    mode: "onChange",
  });

  const { mutate: signUp } = useSignupRequest();

  const onSubmit: SubmitHandler<FormFields> = (data) => {
    signUp(
      { username: data.username, email: data.email, password: data.password },
      {
        onSuccess: () => {
          toast.success("اکانت شما با موفقیت ساخته شد", {
            style: {
              backgroundColor: "#4CAF50", // Green
              color: "white",
              border: 0,
            },
          });
          setPageState("login");
        },
        onError: (error) => {
          console.error("Error during signup:", error);
        },
      }
    );
    reset();
  };

  const err = (name: keyof FormFields) =>
    errors[name]?.message && touchedFields[name];

  return (
    <div className="w-full grid place-items-center">
      <Card className="w-full rounded-b-4xl h-full max-w-md bg-[#f5f5f5] border-none shadow-none">
        <CardHeader>
          <CardTitle className="text-sm font-light text-center">
            برای ثبت‌نام کافیه نام کاربری، ایمیل و یک رمز عبور وارد کنید:
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="sm:space-y-4 space-y-5 w-full flex flex-col items-center"
            noValidate
          >
            <div className="w-10/12">
              <Label htmlFor="username" className="flex items-center"></Label>
              <div className="relative">
                <User
                  className="w-4 h-4 absolute bottom-[10px] right-2 text-[#D8D8D8]"
                  tabIndex={-1}
                />
                <Input
                  id="username"
                  placeholder="نام کاربری"
                  autoComplete="username"
                  {...register("username")}
                  className={clsx(
                    "placeholder:h-10 rounded-full placeholder:text-[#D8D8D8] bg-white border-[#A5A5A5] focus-visible:border-gray-500 pr-7",
                    { "border-red-600": err("username") }
                  )}
                />
              </div>
              {err("username") && (
                <div className="flex gap-1 mr-2 mt-1">
                  <img src={errorIcon} className="h-4 w-4 text-red-400" />
                  <p className="text-red-400 text-xs">
                    {errors.username?.message}
                  </p>
                </div>
              )}
            </div>
            <div className="w-10/12">
              <Label
                htmlFor="email"
                className="flex items-center gap-2"
              ></Label>
              <div className="relative">
                <Mail
                  className="w-4 h-4 absolute bottom-[10px] right-2 text-[#D8D8D8]"
                  tabIndex={-1}
                />
                <Input
                  id="email"
                  type="email"
                  placeholder="ایمیل"
                  autoComplete="email"
                  {...register("email")}
                  className={clsx(
                    "placeholder:h-10 rounded-full placeholder:text-[#D8D8D8] bg-white border-[#A5A5A5] focus-visible:border-gray-500 pr-7",
                    { "border-red-600": err("email") }
                  )}
                />
              </div>
              {err("email") && (
                <div className="flex gap-1 mr-2 mt-1">
                  <img src={errorIcon} className="h-4 w-4 text-red-400" />
                  <p className="text-red-400 text-xs">
                    {errors.email?.message}
                  </p>
                </div>
              )}
            </div>
            <div className="w-10/12">
              <Label
                htmlFor="password"
                className="flex items-center gap-2"
              ></Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPwd ? "text" : "password"}
                  placeholder="رمز عبور"
                  autoComplete="new-password"
                  {...register("password")}
                  className={clsx(
                    "placeholder:h-10 rounded-full placeholder:text-[#D8D8D8] bg-white border-[#A5A5A5] focus-visible:border-gray-500 pr-8",
                    { "border-red-600": err("password") }
                  )}
                />
                <button
                  type="button"
                  onClick={() => setShowPwd((v) => !v)}
                  className="absolute inset-y-0 right-0 px-3 grid place-items-center text-zinc-400 hover:text-zinc-200 cursor-pointer"
                  aria-label={showPwd ? "مخفی کردن" : "نمایش"}
                >
                  {showPwd ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
              {err("password") && (
                <div className="flex gap-1 mr-2 mt-1">
                  <img src={errorIcon} className="h-4 w-4 text-red-400" />
                  <p className="text-red-400 text-xs">
                    {errors.password?.message}
                  </p>
                </div>
              )}
            </div>
            <div className="w-10/12">
              <Label
                htmlFor="confirmPassword"
                className="flex items-center gap-2"
              ></Label>
              <div className="relative">
                <Input
                  id="confirmPassword"
                  type={showPwd2 ? "text" : "password"}
                  placeholder=" تکرار رمز عبور"
                  autoComplete="new-password"
                  {...register("confirmPassword")}
                  className={clsx(
                    "placeholder:h-10 rounded-full placeholder:text-[#D8D8D8] bg-white border-[#A5A5A5] focus-visible:border-gray-500 pr-8",
                    { "border-red-600": err("confirmPassword") }
                  )}
                />
                <button
                  type="button"
                  onClick={() => setShowPwd2((v) => !v)}
                  className="absolute inset-y-0 right-0 px-3 grid place-items-center text-zinc-400 hover:text-zinc-200 cursor-pointer"
                  aria-label={showPwd2 ? "مخفی کردن" : "نمایش"}
                >
                  {showPwd2 ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
              {err("confirmPassword") && (
                <div className="flex gap-1 mr-2 mt-1">
                  <img src={errorIcon} className="h-4 w-4 text-red-400" />
                  <p className="text-red-400 text-xs">
                    {errors.confirmPassword?.message}
                  </p>
                </div>
              )}
            </div>
            <Button
              type="submit"
              className="w-3/12 text-sm rounded-full rahnema self-end ml-8 mt-3"
              disabled={!isValid}
            >
              ثبت نام
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
