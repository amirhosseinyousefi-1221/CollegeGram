import { timeAgoFa } from "@/Lib/commentHelper";
import type { INotification } from "@/Types/Notifications";
import clsx from "clsx";
import { Button } from "../ui/button";
import { Plus } from "lucide-react";
import { useAcceptFollow } from "@/Pages/Notifications/api/useAcceptFollow";
import { useRejectFollow } from "@/Pages/Notifications/api/useRejectFollow";
import { useNavigate } from "react-router-dom";
import { useFollow } from "@/Pages/Profile/api/useFollow";
import { useState } from "react";
import { useCancelFollowRequest } from "@/Pages/Profile/api/useCancelFollowRequest";

type Props = {
  notification: INotification;
};

function OthersNotificationCard({ notification }: Props) {
  const actionMessages: Record<INotification["action"], string> = {
    comment: `${notification.actorUsername} روی این پست کامنت گذاشت.`,
    like: `${notification.actorUsername} این عکس رو لایک کرده.`,
    follow: `${notification.actorUsername} ، ${notification.targetUsername} را دنبال کرد.`,
    accept: `${notification.actorUsername} ، ${notification.targetUsername} را به عنوان دوست پذیرفت`,
    TAG: `${notification.actorUsername} ، ${notification.targetUsername} را توی پستش تگ کرده.`,
    request: `${notification.actorUsername} به ${notification.targetUsername} درخواست دوستی داده.`,
    myFollowRequest: `${notification.actorUsername} هنوز به درخواستت پاسخ نداده.`,
  };
  const [isFollowing, setIsFollowing] = useState(notification.followStatus);
  const actionButtons: Record<INotification["action"], string[]> = {
    comment: [""],
    like: [""],
    follow: isFollowing ? ["دنبال نکردن"] : ["دنبال کردن"],
    accept: [""],
    TAG: [""],
    request: isFollowing ? ["دنبال نکردن"] : ["دنبال کردن"],
    myFollowRequest: ["لغو درخواست"],
  };
  const { actorUsername, actionPhoto, created_at, action } = notification;
  const message = `${actionMessages[action] ?? ""}`;
  const buttons =
    action === "follow"
      ? [isFollowing ? "دنبال نکردن" : "دنبال کردن"]
      : actionButtons[action] ?? [];
  const navigate = useNavigate();
  const { mutate: cancelFollow } = useCancelFollowRequest();
  const { mutate: accept } = useAcceptFollow();
  const { mutate: reject } = useRejectFollow();
  const { mutate: rawFollow } = useFollow();
  const follow = (username: string) => {
    rawFollow(username, {
      onSuccess: () => {
        notification.followStatus === "public" && setIsFollowing("follow");
      },
    });
  };

  const containerStyle = clsx(
    "bg-inherit w-full min-h-16 flex items-center gap-4 rounded-[36px] p-2 "
  );

  const handleClick = (label: string) => {
    if (label === "دنبال کردن") {
      follow(actorUsername);
    } else if (label === "دنبال نکردن") {
      setIsFollowing("public");
    } else if (action === "request" && label === "قبولههه") {
      accept(notification.actorUsername);
    } else if (label === "خوشم نمیاد ازش") {
      reject(actorUsername);
    } else if (label === "لغو درخواست") {
      cancelFollow(actorUsername);
    }
  };
  const handleActionClick = () => {
    if (action === "TAG" || action === "comment" || action === "like") {
      navigate(`/post/${notification.postId}`);
    } else {
      navigate(`/profile/${notification.actorUsername}`);
    }
  };
  return (
    <div className={containerStyle}>
      <div className="w-1/2 flex items-center gap-4">
        <img
          src={actionPhoto}
          onClick={() => handleActionClick()}
          alt="notification"
          className="w-16 h-16 rounded-full object-cover hover:cursor-pointer"
        />

        <div className="flex flex-col">
          <span className="text-sm font-medium">{message}</span>
          <span className="text-[11px] font-normal text-gray-600">
            {timeAgoFa(created_at)}
          </span>
        </div>
      </div>

      {buttons.length > 0 && (
        <div className=" flex gap-4 ">
          {buttons.map((label, index) =>
            label ? (
              <Button
                key={index}
                onClick={() => handleClick(label)}
                className={
                  (clsx("hover:cursor-pointer"),
                  !isFollowing
                    ? "bg-inherit text-primary border border-primary"
                    : "bg-primary")
                }
              >
                {(action === "follow" || action === "request") && <Plus />}
                {label}
              </Button>
            ) : null
          )}
        </div>
      )}
    </div>
  );
}

export default OthersNotificationCard;
