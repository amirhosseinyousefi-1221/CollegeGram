import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { useGetComments } from "@/Pages/Post/api/useGetComments";
import person from "@/Assets/Images/person.svg";
import CommentItem from "./CommentItem";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  commentSchema,
  type AddcommentRequest,
  type CommentFormData,
} from "@/Types/CommentTypes";
import { useGetUserInfo } from "@/Pages/Profile/api/useGetUserInfo";
import send from "@/Assets/Images/send.svg";
import { X } from "lucide-react";
import { useState } from "react";
import { useAddComment } from "@/Pages/Post/api/useAddComment";
import { useQueryClient } from "@tanstack/react-query";
export default function CommentSection({ postId }: { postId: string }) {
  const { data, isLoading, isError } = useGetComments();
  const { data: userInfo } = useGetUserInfo(
    localStorage.getItem("myUsername") ?? ""
  );
  const [replyTo, setReplyTo] = useState<string>("");
  const [replyToUser, setReplyToUser] = useState<string>("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CommentFormData>({
    resolver: zodResolver(commentSchema),
    defaultValues: {
      comment: "",
    },
  });
  const { mutate: addComment } = useAddComment();
  const queryClient = useQueryClient();

  const onSubmit = (values: CommentFormData) => {
    const authorUsername = localStorage.getItem("myUsername") ?? "";

    const payload: AddcommentRequest = {
      postId,
      authorUsername,
      parentCommentId: replyTo || undefined,
      text: values.comment,
    };

    addComment(payload, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["getComments", postId] });
        reset();
        handleRemoveReplyTo();
      },
    });
  };

  const handleRemoveReplyTo = () => {
    setReplyTo("");
    setReplyToUser("");
  };
  return (
    <div className="w-full sm:h-full h-screen mt-5 pb-16" dir="rtl">
      {replyToUser && (
        <div className="flex gap-2">
          <X
            onClick={handleRemoveReplyTo}
            color="red"
            className="border border-red-700 rounded-full hover:cursor-pointer sm:mr-12"
          />
          <span className="font-normal text-black/60">
            {" "}
            شما به {replyToUser} پاسخ می‌دهید
          </span>
        </div>
      )}
      <header className="w-full sm:h-2/12 h-1/12 flex gap-2 items-center px-5 sm:px-0">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex gap-2 w-full items-center"
        >
          <img
            src={
              userInfo?.data?.profilePhoto
                ? userInfo?.data?.profilePhoto
                : person
            }
            className="w-10 aspect-square rounded-full border border-black"
          />

          <Input
            dir="rtl"
            type="text"
            placeholder={"نظر خود را بنویسید ..."}
            className="bg-white rounded-full pr-5 flex-1"
            {...register("comment")}
          />
          <Button
            type="submit"
            className="bg-inherit hover:bg-inherit shadow-none"
          >
            <img src={send} className="" />
          </Button>
        </form>
      </header>

      {errors.comment && (
        <p className="text-red-500 text-sm px-5">{errors.comment.message}</p>
      )}

      <main className="w-full sm:h-10/12 h-full overflow-y-auto px-3 sm:px-0 space-y-4">
        {isLoading && <div className="text-center py-6">در حال بارگذاری…</div>}
        {isError && (
          <div className="text-center py-6 text-red-600">
            خطا در دریافت نظرات
          </div>
        )}
        {!isLoading && !isError && (!data || data?.data?.length === 0) && (
          <div className="text-center py-6 text-slate-600">
            هنوز نظری ثبت نشده است.
          </div>
        )}

        {Array.isArray(data) &&
          data.map((comment) => (
            <CommentItem
              key={comment.id}
              comment={comment}
              setReplyTo={setReplyTo}
              setReplyToUser={setReplyToUser}
              postId={postId}
            
            />
          ))}
      </main>
    </div>
  );
}
