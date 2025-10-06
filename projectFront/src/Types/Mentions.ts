import type { PostPreview } from "./Bookmarks";
export interface GetMnetionsResponse {
  data: {
    posts: {
      data: PostPreview[];
    };
    currentPage: number;
    nextPage: number | null;
    totalPage: number;
  };
}
