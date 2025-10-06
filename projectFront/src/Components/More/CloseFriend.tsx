import profileImage from "@/Assets/Images/profileAvatar.svg";
import { DropddownClosefriendAndBlacklist } from "./DropddownClosefriendAndBlacklist";
import { useGetClosefriendList } from "@/Pages/More/api/useGetClosefriendList";
import Loading from "@/Layout/Profile/Loading";

export default function CloseFriend() {
  const { data, isLoading } = useGetClosefriendList();
  const list = data?.data?.usersInfo;

  return (
    <>
      {isLoading && <Loading />}
      {list?.map((i) => (
        <div
          key={i.username}
          className="flex flex-row sm:h-1/4 h-1/6 w-full sm:w-2/5 pt-10 sm:pt-0 px-6 sm:px-0"
        >
          <header className="flex justify-center w-1/3 min-w-10 aspect-square items-center">
            <img
              src={i.profilePhoto ? i.profilePhoto : profileImage}
              alt="profileImage"
              className="w-full aspect-square bg-slate-300 rounded-full"
            />
          </header>
          <main className="pr-6 justify-center gap-1 w-full aspect-square flex flex-col">
            <span className="text-lg">{i.username}</span>
            <span className="text-slate-400">
              {i.followersCount} دنبال‌کننده
            </span>
          </main>
          <footer className="w-1/12 aspect-square items-center flex justify-end">
            <DropddownClosefriendAndBlacklist
              isclosefriend={true}
              isBlacklist={false}
              userId={i.username}
              followerCount={i.followersCount}
              profileImage={i.profilePhoto}
              isFollowed={true}
            />
          </footer>
        </div>
      ))}
    </>
  );
}
