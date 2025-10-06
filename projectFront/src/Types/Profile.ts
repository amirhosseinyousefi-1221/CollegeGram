export interface ProfileInfo {
  profilePhoto?: string;
  username: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  userBio?: string;
  followersCount: string;
  followingCount: string;
  isFollowed: FollowStatus;
  postsCount?: string;
  isPending?: boolean;
  AmIPrivate: boolean;
}

export interface GetProfileInfoResponse {
  profilePhoto?: string;
  username: string;
  firstName?: string;
  lastName?: string;
  userBio?: string;
}

export interface EditProfileRequest {
  profilePhotoUrl?: File;
  firstName?: string;
  lastName?: string;
  email?: string;
  password?: string;
  isPrivate?: boolean;
  userBio?: string;
}

export interface EditProfileResponse {
  status: string;
  message: string;
  data: {};
}

export interface GetPost {
  firstImage: string;
  id: string;
}
export interface GetPostsResponse {
  posts: GetPost[];
  isPrivate: boolean;
  isClosefriend: boolean;
  isBlock: boolean;
  isFollowed: boolean;
}
export interface IProgressBar {
  stage: Stages;
}
export type Stages = 1 | 2 | 3;

export type FollowerOrFollowing = "followers" | "followings";
export interface FollowersUsers {
  followers: UserSomeFields[];
}
export interface FollowingsUsers {
  followed: UserSomeFields[];
}
export interface UserSomeFields {
  profilePhoto?: string;
  username: string;
  followersCount: number;
}

export type FollowStatus =
  | "private"
  | "block"
  | "closefriend"
  | "follow"
  | "myself"
  | "public";

export interface FollowResponse {
  result: FollowResult;
}
export interface CancelFollow {
  data: string;
}

export type FollowResult = "pending" | "followed";
