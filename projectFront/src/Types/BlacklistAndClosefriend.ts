export interface BlockOrCloseReq {
  //POST
  targetUser: string;
}

export interface BlockOrCloseRes {
  message: string;
}

export interface BlockedOrCloseUser {
  username: string;
  profilePhoto: string | undefined;
  followersCount: string;
}

export interface BlockListData {
  blocked: BlockedOrCloseUser[];
  message: string;
}

export interface BlockListResponse {
  message: string;
  data: BlockListData;
}

export interface CloseListData {
  usersInfo: BlockedOrCloseUser[];
}

export interface CloseListResponse {
  message: string;
  data: CloseListData;
}
