import type { PostPreview } from "./Bookmarks";

export type Close = "true" | "false";
export interface NewPostRequest {
  postImages: File[];
  caption?: string;
  mention?: string;
  isCloseFriend: Close;
}
export interface NewPostResponse {
  status: string;
  message: string;
  data: {};
}

export interface GetPostResponse {
  postId: string;
  postPhotos: string[];
  ownerProfilePhoto?: string;
  ownerUsername: string;
  created_at: string;
  caption?: string;
  mentionedUsers?: string[];
  likeCount: number;
  bookmarkedCount: number;
  isOwner: boolean;
  isLiked: boolean;
  isBookmarked: boolean;
  commentCount: number;
}

export interface EditPostRequest {
  postId: string;
  urls?: string[];
  images: File[];
  caption: string;
  mentionedUsers: string;
  isCloseFriend: Close;
}
export interface EditPostResponse {
  data: {};
}
export interface getPostsResponse {
  response: {
    data: {
      posts: PostPreview[];
    };
    status: PostStatus;
    currentPage: number;
    nextPage: number | null;
    totalPage: number;
  };
}

export type PostStatus =
  | "private"
  | "block"
  | "closefriend"
  | "follow"
  | "myself"
  | "public";
