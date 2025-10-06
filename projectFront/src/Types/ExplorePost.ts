export interface FollowersPostsInfo {
  data: {
    posts: {
      data: FollowersPostsCard[];
    };
  };
  currentPage: number;
  nextPage: number;
  totalPages: number;
}

export interface FollowersPostsCard {
  username: string;
  followersCount: number;
  commentsCount: number;
  likeCount: number;
  bookmarkedCount: number;
  postId: string;
  postPhoto: string;
  isLiked: boolean;
  isBookmarked: boolean;
  ownerProfilePhoto?: string;
}
