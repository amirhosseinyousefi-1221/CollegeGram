import { useState } from "react";
import clsx from "clsx";

import BlackList from "@/Components/More/BlackList";
import CloseFriend from "@/Components/More/CloseFriend";
import { Card, CardContent, CardHeader } from "@/Components/ui/card";
import ProfileLayout from "@/Layout/Profile/ProfileLayout";

type TabKey = "closeFriends" | "blackList";

export default function MorePage() {
  const [activeTab, setActiveTab] = useState<TabKey>("closeFriends");

  return (
    <ProfileLayout>
      <Card className="w-full h-full">
        <CardHeader className="w-full h-1/12 flex gap-6 items-center text-2xl text-slate-400">
          <span
            role="button"
            tabIndex={0}
            onClick={() => setActiveTab("closeFriends")}
            onKeyDown={(e) =>
              (e.key === "Enter" || e.key === " ") &&
              setActiveTab("closeFriends")
            }
            aria-selected={activeTab === "closeFriends"}
            className={clsx(
              "cursor-pointer select-none transition-colors",
              activeTab === "closeFriends"
                ? "text-slate-900 font-semibold"
                : "hover:text-slate-600"
            )}
          >
            دوستان نزدیک
          </span>

          <span className="text-slate-300">|</span>

          <span
            role="button"
            tabIndex={0}
            onClick={() => setActiveTab("blackList")}
            onKeyDown={(e) =>
              (e.key === "Enter" || e.key === " ") && setActiveTab("blackList")
            }
            aria-selected={activeTab === "blackList"}
            className={clsx(
              "cursor-pointer select-none transition-colors",
              activeTab === "blackList"
                ? "text-slate-900 dark:text-slate-100 font-semibold"
                : "hover:text-slate-600"
            )}
          >
            لیست سیاه
          </span>
        </CardHeader>

        <CardContent className="w-full h-11/12 overflow-y-auto flex flex-col gap-2">
          {activeTab === "closeFriends" ? <CloseFriend /> : <BlackList />}
        </CardContent>
      </Card>
    </ProfileLayout>
  );
}
