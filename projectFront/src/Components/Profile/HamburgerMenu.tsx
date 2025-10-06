import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/Components/ui/drawer";
import { Menu, TableOfContents } from "lucide-react";
import Navbar from "./Navbar";
import { NavLink } from "react-router-dom";
import clsx from "clsx";

export function HamburgerMenu() {
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Menu className="sm:hidden" />
      </DrawerTrigger>
      <DrawerContent>
        <DrawerFooter>
          <DrawerClose asChild>
            <div dir="rtl" className="flex flex-col space-y-2">
              <Navbar />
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
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
