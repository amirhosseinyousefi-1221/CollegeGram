import { Bell, Bookmark, Tag } from "lucide-react";
import homeIcon from "@/Assets/Images/myPageNavIcon.svg";

export const elements = [
  { name: "صفحه من", route: "/dashboard", icon: <img src={homeIcon} /> },
  { name: "ذخیره‌ها", route: "/saved", icon: <Bookmark fill="black" /> },
  { name: "اعلانات", route: "/notifications", icon: <Bell fill="black" /> },
  { name: "تگ‌شده‌ها", route: "/tagged", icon: <Tag strokeWidth={3} /> },
];
