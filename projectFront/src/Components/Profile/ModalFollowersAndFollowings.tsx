import { Button } from "@/Components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/Components/ui/dialog";

import type {
  FollowerOrFollowing,
  FollowersUsers,
  FollowingsUsers,
  UserSomeFields,
} from "@/Types/Profile";
import profileAvatar from "@/Assets/Images/profileAvatar.svg";
import threeDots from "@/Assets/Images/threeDots.svg";
import { useGetFollowings } from "@/Pages/Profile/api/useGetFollowings";
import { useGetFollowers } from "@/Pages/Profile/api/useGetFollowers";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { useLocation } from "react-router-dom";
const ModalFollowersAndFollowings = ({
  followersOrFollowing,
  username,
}: {
  followersOrFollowing: FollowerOrFollowing;
  username: string;
}) => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [isOpen, setOpen] = useState<boolean>(false);
  const { data } =
    followersOrFollowing === "followers"
      ? useGetFollowers(username, isOpen)
      : useGetFollowings(username, isOpen);

  const location = useLocation();
  const users: UserSomeFields[] =
    followersOrFollowing === "followers"
      ? (data?.data as FollowersUsers)?.followers ?? []
      : (data?.data as FollowingsUsers)?.followed ?? [];

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <Dialog
      key={location.pathname}
      onOpenChange={(open) => setOpen(open)}
      open={isOpen}
    >
      <DialogTrigger asChild className="hover:cursor-pointer">
        <span>
          {followersOrFollowing === "followers" ? "دنبال کننده" : "دنبال شونده"}
        </span>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] max-h-[672px] px-18 py-14">
        <DialogHeader>
          <DialogTitle className="flex justify-center items-center">
            {followersOrFollowing === "followers"
              ? "دنبال کننده‌ها"
              : "دنبال شونده‌ها"}
          </DialogTitle>
          <DialogDescription></DialogDescription>
        </DialogHeader>

        <div className="max-h-[360px] overflow-y-auto flex flex-col gap-4 pr-2  ">
          {users.map((user, index) => (
            <div className="flex flex-col gap-4" key={index}>
              <div className="flex">
                <div className="flex justify-end items-center">
                  <img
                    className="w-6 h-6 hover:cursor-pointer"
                    src={threeDots}
                    alt="options"
                    onClick={() => {
                      navigate(`/profile/${user.username}`);
                      queryClient.invalidateQueries({
                        queryKey: ["getUserInfo"],
                      });
                      queryClient.invalidateQueries({
                        queryKey: ["getUserPosts", user.username],
                      });
                    }}
                  />
                </div>
                <div className="flex flex-col w-full mr-2 gap-2">
                  <span className="[direction:rtl] text-[13px]/5 font-bold">
                    {user.username}
                  </span>
                  <span className="[direction:rtl] text-[11px]/5">
                    {user.followersCount + " "} دنبال کننده
                  </span>
                </div>
                <div className="flex justify-center items-center w-14 ">
                  <img ////inja bug darim
                    src={user.profilePhoto ? user.profilePhoto : profileAvatar}
                    className="rounded-full w-full  border border-gray-700 aspect-square"
                    alt="profile"
                  />
                </div>
              </div>
              {index !== users.length - 1 && (
                <div className="h-0 w-full border border-[#A5A5A5]"></div>
              )}
            </div>
          ))}
        </div>

        <DialogFooter>
          <DialogClose asChild>
            <Button className="w-19 rounded-3xl px-4 py-2 bg-[#EA5A69]">
              بستن
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ModalFollowersAndFollowings;
