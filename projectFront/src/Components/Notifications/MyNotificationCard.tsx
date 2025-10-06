import { timeAgoFa } from "@/Lib/commentHelper";
import type { INotification } from "@/Types/Notifications";
import clsx from "clsx";
import { Button } from "../ui/button";
import { Plus } from "lucide-react";
import { useAcceptFollow } from "@/Pages/Notifications/api/useAcceptFollow";
import { useRejectFollow } from "@/Pages/Notifications/api/useRejectFollow";
import { useNavigate } from "react-router-dom";
import person from "@/Assets/Images/person.svg";
import { useFollow } from "@/Pages/Profile/api/useFollow";
import { useState } from "react";
import { useCancelFollowRequest } from "@/Pages/Profile/api/useCancelFollowRequest";

const actionMessages: Record<INotification["action"], string> = {
  comment: "روی پست شما کامنت گذاشت.",
  like: "این عکس رو لایک کرده.",
  follow: "دنبالت کرد.",
  accept: "درخواست دوستی‌ات رو قبول کرد.",
  TAG: "توی اون یکی عکس تگت کرده.",
  request: "درخواست دوستی داده.",
  myFollowRequest: "هنوز به درخواستت جواب نداده",
};

const actionButtons: Record<INotification["action"], string[]> = {
  comment: [""],
  like: [""],
  follow: ["دنبال کردن"],
  accept: [""],
  TAG: [""],
  request: ["قبولههه", "خوشم نمیاد ازش"],
  myFollowRequest: ["لغو درخواست"],
};

type Props = {
  notification: INotification;
};

function MyNotificationCard({ notification }: Props) {
  const { actorUsername, actionPhoto, created_at, isRead, action } =
    notification;
  const [isFollowing, setIsFollowing] = useState(false);
  const message = `${actorUsername} ${actionMessages[action] ?? ""}`;
  const buttons =
    action === "follow"
      ? [isFollowing ? "دنبال نکردن" : "دنبال کردن"]
      : actionButtons[action] ?? [];
  const navigate = useNavigate();
  const { mutate: accept } = useAcceptFollow();
  const { mutate: reject } = useRejectFollow();
  const { mutate: rawFollow } = useFollow();

  const { mutate: cancelFollow } = useCancelFollowRequest();
  const follow = (username: string) => {
    rawFollow(username, {
      onSuccess: () => setIsFollowing(true),
    });
  };
  const containerStyle = clsx(
    "w-full min-h-16 flex items-center gap-4 rounded-[36px] p-2",
    { "bg-[#E9E4FF]": !isRead }
  );

  const handleClick = (label: string) => {
    if (label === "دنبال کردن") {
      follow(notification.actorUsername);
    } else if (label === "دنبال نکردن") {
      setIsFollowing(false);
    } else if (action === "request" && label === "قبولههه") {
      accept(notification.actorUsername);
    } else if (label === "خوشم نمیاد ازش") {
      reject(notification.actorUsername);
    } else if (label === "'لغو درخواست'") {
      cancelFollow(notification.actorUsername);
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
          src={actionPhoto ? actionPhoto : person}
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
        <div className="flex gap-4">
          {buttons.map((label, index) =>
            label && !(label === "دنبال کردن" && isFollowing) ? (
              <Button
                key={index}
                onClick={() => handleClick(label)}
                className={clsx(
                  "hover:cursor-pointer",
                  label === "خوشم نمیاد ازش" || label === "لغو درخواست"
                    ? "bg-inherit text-primary border border-primary hover:bg-primary/10"
                    : "bg-primary",
                  label === "دنبال نکردن" && "bg-inherit hover:bg-primary/10 text-primary border border-primary rounded-[100px]"
                )}
              >
                {label === "دنبال کردن" && <Plus />}
                {label}
              </Button>
            ) : null
          )}
        </div>
      )}
    </div>
  );
}

export default MyNotificationCard;
