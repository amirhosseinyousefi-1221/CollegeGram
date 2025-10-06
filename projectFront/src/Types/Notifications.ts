export type NotificationState = "mine" | "friends";
export interface MyNotifications {
  data: {
    data: INotification[];
    nextPage: number;
    currentPage: number;
    totalPages: number;
  };
}

export interface INotification {
  action: notifAction;
  actionPhoto: string;
  actorUsername: string;
  created_at: string;
  id: string;
  isRead: boolean;
  message?: string;
  postId?: string;
  targetUsername: string;
  followStatus: Follow;
}
type Follow = "follow" | "public" | "private";
type notifAction =
  | "like"
  | "comment"
  | "follow"
  | "accept"
  | "TAG"
  | "request"
  | "myFollowRequest";
export type NewNotifsResponse = number;
