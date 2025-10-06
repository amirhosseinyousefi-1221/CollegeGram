// DropddownClosefriendAndBlacklist.tsx
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/Components/ui/dropdown-menu";
import RahLogo from "@/Assets/Images/rahLogo.svg";
import { LucideExternalLink } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function DropdownExit() {
  const navigate = useNavigate();
  const exitHandeler = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("myUsername");
    navigate("/");
  };
  return (
    <DropdownMenu dir="rtl">
      <DropdownMenuTrigger asChild>
        <img src={RahLogo} className="w-20 h-auto rounded-3xl cursor-pointer" />
      </DropdownMenuTrigger>

      <DropdownMenuContent className="w-fit h-fit sm:ml-15 sm:rounded-tl-none mr-27 -mt-12 sm:mt-0">
        <DropdownMenuItem onClick={exitHandeler}>
          <span className="flex gap-2 items-center text-red-500 px-1 font-bold">
            <LucideExternalLink className="text-red-500" />
            خروج
          </span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
