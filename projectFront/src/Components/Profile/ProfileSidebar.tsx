import { useGetUserInfo } from "@/Pages/Profile/api/useGetUserInfo";
import Navbar from "@/Components/Profile/Navbar";
import SearchAndExplore from "@/Components/Profile/SearchAndExplore";
import { TableOfContents } from "lucide-react";
import { NavLink } from "react-router-dom";
import clsx from "clsx";
import person from "@/Assets/Images/person.svg";
// import { Button } from "@/Components/ui/button";
// import { handleLogOut } from "@/Lib/utils";

function ProfileSidebar() {
  const { data } = useGetUserInfo();
  const profile = data?.data;
  return (
    <div className="flex h-full flex-col p-5 justify-between">
      <div className="gap-2 flex flex-col h-fit">
        {profile?.isFollowed === "myself" && (
          <div className="flex items-center gap-4 px-8 pb-2">
            <img
              src={profile.profilePhoto ? profile.profilePhoto : person}
              alt={profile.username}
              className="w-1/4 aspect-square rounded-full object-cover border bg-[#F5F5F5]"
            />
            <span className="text-base/6">{data?.data?.username}</span>
          </div>
        )}

        <Navbar />
        <div className="border border-[#A5A5A5] w-full"></div>
        <SearchAndExplore />
      </div>

      <NavLink
        className={({ isActive }) =>
          clsx(
            "flex items-center gap-3 p-3 rounded-full transition",
            isActive
              ? "sm:bg-background bg-gray-200 shadow-md"
              : "bg-none hover:bg-slate-100"
          )
        }
        to="/more"
      >
        <TableOfContents />
        بیشتر
      </NavLink>
    </div>
  );
}

export default ProfileSidebar;
