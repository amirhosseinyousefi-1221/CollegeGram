export interface GetBookmarksResponse {
  data: {
    posts: {
      data: PostPreview[];
    };
    currentPage: number;
    nextPage: number | null;
    totalPage: number;
  };
}
export interface PostPreview {
  id: string;
  firstImage: string;
}
