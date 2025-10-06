import type { SortedUsersInfo } from "@/Types/Search";
import { Card, CardContent, CardFooter } from "../ui/card";
import { Button } from "../ui/button";
import { Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import person from "@/Assets/Images/person.svg";
import { cn } from "@/Lib/utils";

function SearchUserCard({
  user,
  followUser,
  unFollowUser,
}: {
  user: SortedUsersInfo;
  followUser: (username: string) => void;
  unFollowUser: (username: string) => void;
}) {
  const navigate = useNavigate();
  const handleUserClick = () => {
    navigate(`/profile/${user.username}`);
  };
  const followHandler = () => {
    user.isFollowed === "followed"
      ? unFollowUser(user.username)
      : followUser(user.username);
  };
  return (
    <Card className=" border-0 sm:border sm:border-solid-[#A5A5A5] sm:bg-white  sm:rounded-3xl p-4 bg-inherit shadow-none ">
      <CardContent className=" pl-8 pr-4 flex " onClick={handleUserClick}>
        <div className="flex gap-3">
          <img
            src={user.profilePhoto ? user.profilePhoto : person}
            className="w-16 h-16 rounded-[20px] "
          />
          <div className="flex flex-col justify-center gap-1">
            <span className="font-bold text-xs">{user.username}</span>
            <div className="flex gap-1 items-center">
              <span className="text-[8px] font-normal ">
                {user.followersCount}
              </span>
              <span className="text-[8px] font-normal">دنبال کننده</span>
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-0">
        <Button
          onClick={followHandler}
          className={cn(
            "w-full hidden sm:flex sm:items-center ",
            user.isFollowed === "followed"
              ? "border border-primary text-primary bg-inherit hover:bg-rose-50"
              : "bg-primary text-white "
          )}
        >
          {user.isFollowed === "notFollowed" && (
            <Plus className="text-white" strokeWidth={2} />
          )}
          {user.isFollowed === "followed" ? "دنبال نکردن" : "دنبال کردن"}
        </Button>
      </CardFooter>
    </Card>
  );
}

export default SearchUserCard;
