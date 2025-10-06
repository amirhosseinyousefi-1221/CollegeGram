import { useState } from "react";
import type { NotificationState } from "@/Types/Notifications";
import ProfileLayout from "@/Layout/Profile/ProfileLayout";

import FriendsNotif from "@/Components/Notifications/FriendsNotif";
import clsx from "clsx";
import MyNotif from "@/Components/Notifications/MyNotif";
import { useGetUnReadCounts } from "./api/useGetUnReadCount";

export default function NotificationPageLayout() {
  const [notificationState, setNotificationState] =
    useState<NotificationState>("mine");
  const { data } = useGetUnReadCounts();
  const unreadCount = data?.data;
  return (
    <ProfileLayout>
      <div className="flex flex-col gap-12 sm:mr-18 w-full sm:items-start items-center">
        <span className="text-2xl font-bold">اعلانات</span>
        <div className="flex gap-7 mr-4 ">
          <div className="flex gap-4">
            <h1
              className={clsx("cursor-pointer text-xl font-medium", {
                "text-[#A5A5A5]": notificationState === "friends",
                "text-[#191919]": notificationState === "mine",
              })}
              onClick={() => {
                setNotificationState("mine");
              }}
            >
              اعلانات من
            </h1>
            <div className="bg-[#F6881F] rounded-full w-6 h-6 flex justify-center items-center">
              <span className="text-white font-medium text-xs/4">
                {unreadCount}
              </span>
            </div>
          </div>
          <span>|</span>

          <h1
            className={clsx("cursor-pointer text-xl font-medium", {
              "text-[#A5A5A5]": notificationState === "mine",
              "text-[#191919]": notificationState === "friends",
            })}
            onClick={() => {
              setNotificationState("friends");
            }}
          >
            اعلانات دوستان من
          </h1>
        </div>

        {notificationState === "mine" ? <MyNotif /> : <FriendsNotif />}
      </div>
    </ProfileLayout>
  );
}
