import { CornerUpLeft, Heart } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/Components/ui/card";
import { timeAgoFa } from "@/Lib/commentHelper";
import type { IComment } from "@/Types/CommentTypes";
import { useLikeComment } from "@/Pages/Post/api/useLikeComment";
import { useUnLikeComment } from "@/Pages/Post/api/useUnLikeComment";

export default function CommentItem({
  postId,
  comment,
  setReplyTo,
  setReplyToUser,
}: {
  postId: string;
  comment: IComment;
  setReplyTo: React.Dispatch<React.SetStateAction<string>>;
  setReplyToUser: React.Dispatch<React.SetStateAction<string>>;
}) {
  const hasReplies = (comment.replies?.length ?? 0) > 0;
  const { mutate: likeComment } = useLikeComment(postId);
  const { mutate: unLikeComment } = useUnLikeComment(postId);

  const handleLike = (comment: IComment) => {
    comment.isliked ? unLikeComment(comment.id) : likeComment(comment.id);
  };
  console.log(comment.id, typeof comment.id);
  return (
    <Card className="w-full h-fit pl-2 sm:py-0">
      <CardHeader className="flex justify-between w-full h-fit px-0">
        <div className="w-1/2 flex gap-2 items-center">
          <span className="font-bold text-xl">{comment.authorUsername}</span>
          <span className="text-xs text-slate-500">
            {timeAgoFa(comment.date)}
          </span>
        </div>

        <div className="flex gap-5 text-primary">
          <span className="flex gap-2 items-center select-none">
            {comment.likesCount}
            <Heart
              className="w-4 h-4 hover:cursor-pointer"
              fill={comment.isliked ? "currentColor" : "none"}
              onClick={() => handleLike(comment)}
            />
          </span>
          <button
            className="flex gap-2 items-center cursor-pointer hover:opacity-60"
            onClick={() => {
              setReplyTo(comment.id);
              setReplyToUser(comment.authorUsername);
            }}
          >
            پاسخ <CornerUpLeft className="w-4 h-4" />
          </button>
        </div>
      </CardHeader>
      <CardContent className="leading-7">{comment.text}</CardContent>
      {hasReplies && (
        <>
          {comment.replies.map((reply: IComment) => (
            <Card
              key={reply.id}
              className="w-full h-fit pr-12 sm:py-0 border-slate-100 bg-inherit py-0"
            >
              <CardHeader className="flex justify-between w-full h-fit px-0">
                <div className="w-1/2 flex gap-2 items-center">
                  <span className="font-bold text-xl">
                    {reply.authorUsername}
                  </span>
                  <span className="text-xs text-slate-500">
                    {timeAgoFa(reply.date)}
                  </span>
                </div>

                <div className="flex gap-5 text-primary">
                  <span className="flex gap-2 items-center select-none">
                    {reply.likesCount}
                    <Heart
                      className="w-4 h-4 hover:cursor-pointer"
                      fill={reply.isliked ? "currentColor" : "none"}
                      onClick={() => handleLike(reply)}
                    />
                  </span>
                </div>
              </CardHeader>
              <CardContent className="leading-7 pr-3 pl-0">
                {reply.text}
              </CardContent>
              {reply.replies &&
                reply.replies.map((nestedReply: IComment) => (
                  <Card
                    key={nestedReply.id}
                    className="w-full h-fit pr-24 sm:py-0 border-slate-100 bg-inherit py-0"
                  >
                    <CardHeader className="flex justify-between w-full h-fit px-0">
                      <div className="w-1/2 flex gap-2 items-center">
                        <span className="font-bold text-xl">
                          {nestedReply.authorUsername}
                        </span>
                        <span className="text-xs text-slate-500">
                          {timeAgoFa(nestedReply.date)}
                        </span>
                      </div>

                      <div className="flex gap-5 text-primary">
                        <span className="flex gap-2 items-center select-none">
                          {nestedReply.likesCount}
                          <Heart
                            className="w-4 h-4 hover:cursor-pointer"
                            fill={nestedReply.isliked ? "currentColor" : "none"}
                            onClick={() => handleLike(nestedReply)}
                          />
                        </span>
                      </div>
                    </CardHeader>
                    <CardContent className="leading-7 pr-3 pl-0">
                      {nestedReply.text}
                    </CardContent>
                  </Card>
                ))}
            </Card>
          ))}
        </>
      )}
    </Card>
  );
}
