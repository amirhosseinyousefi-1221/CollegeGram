import { ModalEditProfile } from "@/Components/Profile/ModalEditProfile";
import { Button } from "@/Components/ui/button";
import ModalFollowersAndFollowings from "@/Components/Profile/ModalFollowersAndFollowings";
import { useFollow } from "@/Pages/Profile/api/useFollow";
import { useParams } from "react-router-dom";
import { useUnfollow } from "@/Pages/Profile/api/useUnFollow";
import { useGetUserInfo } from "@/Pages/Profile/api/useGetUserInfo";
import person from "@/Assets/Images/person.svg";
import { Plus } from "lucide-react";
import Loading from "@/Layout/Profile/Loading";
import { DropddownClosefriendAndBlacklist } from "../More/DropddownClosefriendAndBlacklist";
import { useCancelFollowRequest } from "@/Pages/Profile/api/useCancelFollowRequest";
import clsx from "clsx";
function UserInfo() {
  const { data, isLoading } = useGetUserInfo();
  const userInfo = data?.data;
  if (userInfo?.isFollowed === "myself") {
    localStorage.setItem("myUsername", userInfo.username);
  }
  const {
    profilePhoto,
    username,
    firstName,
    lastName,
    userBio,
    followersCount,
    followingCount,
    postsCount,
    isFollowed,
    isPending,
    AmIPrivate,
  } = userInfo ?? {
    profilePhoto: person,
    username: "userId",
    firstName: "firstName",
    lastName: "lastName",
    userBio: " Hello i'm using CollegeGram",
    followersCount: "0",
    followingCount: "0",
    postCount: "0",
    isFollowed: "notFollowed",
    isPending: "false",
    AmIPrivate: "false",
  };
  const { usernameId } = useParams();
  const { mutate: follow } = useFollow();
  const { mutate: unFollow } = useUnfollow();
  const { mutate: cancelFollow } = useCancelFollowRequest();
  const followHandler = () => {
    if (isFollowed === "follow" && usernameId) unFollow(usernameId);
    else if (isPending && usernameId) cancelFollow(usernameId);
    else if (
      (isFollowed === "private" || isFollowed === "public") &&
      usernameId
    )
      follow(usernameId);
  };
  return (
    <div>
      {isLoading && <Loading />}
      {isFollowed === "myself" && (
        <h1 className="mb-10 font-bold text-xl">صفحه من</h1>
      )}
      {!isLoading && (
        <div className="flex items-center gap-4 sm:flex-row sm:justify-between flex-col">
          <div className="flex w-full items-center gap-6">
            <img
              src={profilePhoto ? profilePhoto : person}
              className="sm:w-[12%] w-[20%] aspect-square bg-[#F5F5F5] rounded-full"
            />
            <div className="flex flex-col w-11/12 gap-3 ">
              <div className="flex  items-center gap-2 pt-3 sm:p-0">
                <div className=" font-bold text-xl flex gap-1">
                  <span>{lastName}</span>
                  <span>{firstName}</span>
                </div>
                <div className="py-2 mr-2 font-[Montserrat] text-sm font-normal">
                  {username}@
                </div>
                <div>
                  {isFollowed !== "myself" && (
                    <Button
                      onClick={followHandler}
                      className={clsx(
                        "hidden sm:flex",
                        isFollowed === "follow" &&
                          "bg-white hover:bg-rose-100 border border-primary text-primary",
                        isPending &&
                          "bg-white hover:bg-rose-100 border border-primary text-primary",
                        isFollowed === "block" && "bg-slate-400 text-white"
                      )}
                      disabled={isFollowed === "block" ? true : false}
                    >
                      {isFollowed === "notFollowed" && (
                        <Plus className="text-white" />
                      )}
                      {isPending
                        ? "لغو درخواست"
                        : isFollowed === "follow"
                        ? "دنبال نکردن"
                        : "دنبال کردن"}
                    </Button>
                  )}
                </div>
              </div>
              <div className=" w-full text-amber-500 text-xs sm:text-sm items-center flex gap-4 justify-between">
                <div className="flex gap-2">
                  <span className="text-amber-500 ">
                    {followersCount?.toString() + " "}
                    <ModalFollowersAndFollowings
                      followersOrFollowing={"followers"}
                      username={username}
                    />
                  </span>
                  <p>|</p>
                  <span className="text-amber-500">
                    {followingCount?.toString() + " "}
                    <ModalFollowersAndFollowings
                      followersOrFollowing={"followings"}
                      username={username}
                    />
                  </span>
                  <p>|</p> {postsCount} پست
                </div>

                {isFollowed !== "myself" && (
                  <DropddownClosefriendAndBlacklist
                    isclosefriend={isFollowed === "closefriend" ? true : false}
                    isBlacklist={isFollowed === "block" ? true : false}
                    userId={username}
                    followerCount={followersCount}
                    profileImage={profilePhoto}
                    isFollowed={
                      isFollowed === "follow" || isFollowed === "closefriend"
                        ? true
                        : false
                    }
                  />
                )}
              </div>
              <div className="font-normal text-sm text-[#A5A5A5]">
                {userBio}
              </div>
              {isFollowed !== "myself" && (
                <Button
                  onClick={followHandler}
                  className={
                    isFollowed === "follow"
                      ? "bg-white flex sm:hidden hover:bg-rose-100 border border-primary text-primary"
                      : "flex sm:hidden"
                  }
                >
                  {isFollowed ? "دنبال نکردن" : "دنبال کردن"}
                </Button>
              )}
            </div>
          </div>
          {isFollowed === "myself" && (
            <div className="max-sm:w-full">
              <ModalEditProfile />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default UserInfo;
