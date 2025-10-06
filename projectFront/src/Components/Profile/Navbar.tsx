import { elements } from "@/Consts/navbarConsts";
import { useGetUnReadCounts } from "@/Pages/Notifications/api/useGetUnReadCount";
import clsx from "clsx";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  const { data } = useGetUnReadCounts();
  const unreadCount = data?.data;
  return (
    <>
      {elements.map((e) => (
        <NavLink
          key={e.route}
          to={e.route}
          className={({ isActive }) =>
            clsx(
              "flex items-center p-3 justify-between rounded-full transition",
              isActive
                ? "sm:bg-background bg-gray-200 shadow-md"
                : "bg-none hover:bg-slate-100"
            )
          }
        >
          <div className="flex items-center gap-3">
            {e.icon}
            {e.name}
          </div>
          {e.name === "اعلانات" && unreadCount !== 0 && (
            <div className="bg-[#F6881F] rounded-full w-6 h-6 flex justify-center items-center">
              <span className="text-white font-medium text-xs/4">
                {unreadCount}
              </span>
            </div>
          )}
        </NavLink>
      ))}
      <div className="flex-grow sm:hidden" />
    </>
  );
}
