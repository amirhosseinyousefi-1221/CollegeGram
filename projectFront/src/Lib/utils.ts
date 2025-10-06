import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const handleLogOut = () => {
  localStorage.removeItem("accessToken");
  localStorage.removeItem("myUsername");
  window.location.reload();
};
