import { z } from "zod";

export interface IComment {
  id: string;
  authorUsername: string;
  text: string;
  date: string;
  likesCount: number;
  isliked: boolean;
  replies: IComment[];
}

export type GetCommentsResponse = Comment[];


export interface AddcommentRequest {
  postId: string;
  authorUsername: string;
  text: string;
  parentCommentId: string | undefined;
}


export const commentSchema = z.object({
  comment: z
    .string()
    .min(1, "نظر نمی‌تواند خالی باشد")
    .max(200, "حداکثر ۲۰۰ کاراکتر مجاز است"),
});

export type CommentFormData = z.infer<typeof commentSchema>;
