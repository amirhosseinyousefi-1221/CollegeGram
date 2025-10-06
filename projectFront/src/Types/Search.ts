import type { FollowStatus } from "./Profile";

export interface serachUsersResponse {
  usersInfo: {
    data: SortedUsersInfo[];
  };

  currentPage: number;
  nextPage: number;
  totalPages: number;
}

export interface SerachPostsResponse {
  postsInfo: {
    data: SortedPostsInfo[];
  };

  currentPage: number;
  nextPage: number;
  totalPages: number;
}

export interface SortedUsersInfo {
  profilePhoto: string;
  username: string;
  followersCount: number;
  isFollowed: "followed" | "notFollowed";
}

export interface SortedPostsInfo {
  id: string;
  firstImage: string;
}

export interface PostUserQuery {
  data: {};
}
export interface searchSuggestionRequest {
  searchQuery: string;
}
export interface searchSuggestionResponse {
  usersInfo: {
    data: searchPreview[];
  };
}
type searchPreview = { username: string; profilePhoto?: string };
export interface searchHistoryResponse {
  searchHistory: string[];
}

export type SearchQuery = string;
export type ResponseKey = "usersInfo" | "postsInfo";
