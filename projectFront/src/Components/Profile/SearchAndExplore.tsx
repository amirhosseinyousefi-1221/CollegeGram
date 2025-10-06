import { elements } from "@/Consts/searchAndExplore";
import clsx from "clsx";
import { NavLink } from "react-router-dom";

export default function SearchAndExplore() {
  return (
    <>
      {elements.map((e) => (
        <NavLink
          key={e.route}
          to={e.route}
          className={({ isActive }) =>
            clsx(
              "flex items-center gap-3 p-3 rounded-full transition",
              isActive
                ? "bg-background shadow-md"
                : "bg-none hover:bg-slate-100"
            )
          }
        >
          {e.icon}
          <span className="hidden sm:flex">{e.name}</span>
        </NavLink>
      ))}
    </>
  );
}
