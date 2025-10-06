import { Search } from "lucide-react";
import exploreIcon from "@/Assets/Images/exploreNavIcon.svg";

export const elements = [
  { name: "اکسپلور", route: "/explore", icon: <img src={exploreIcon} /> },
  { name: "جستجو", route: "/search", icon: <Search strokeWidth={3} /> },
];
