// DropddownClosefriendAndBlacklist.tsx
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/Components/ui/dropdown-menu";
import { EllipsisVertical, UserRoundPlus, UserRoundX } from "lucide-react";
import { useState } from "react";
import ModalBlacklist from "./ModalBlacklist";
import ModalClosefriend from "./ModalClosefriend";
import { useAddClosefriend } from "@/Pages/More/api/useAddClosefriend";
import { useRemoveClosefriend } from "@/Pages/More/api/useRemoveClosefriend";
import { useAddBlacklist } from "@/Pages/More/api/useAddBlacklist";
import { useRemoveBlacklist } from "@/Pages/More/api/useRemoveBlacklist";

export function DropddownClosefriendAndBlacklist(props: {
  isclosefriend: boolean;
  isBlacklist: boolean;
  userId: string;
  followerCount: string;
  profileImage?: string;
  isFollowed: boolean;
}) {
  const [isclosefriend, setIsclosefriend] = useState<boolean>(
    props.isclosefriend
  );
  const [isBlacklist, setIsBlacklist] = useState<boolean>(props.isBlacklist);
  const addFuncClose = useAddClosefriend();
  const removeFunClose = useRemoveClosefriend();
  const addFuncBlock = useAddBlacklist();
  const removeFunBlock = useRemoveBlacklist();

  const closefriendHandeler = () => {
    if (isclosefriend) {
      removeFunClose.mutate({ targetUser: props.userId });
    } else {
      addFuncClose.mutate({ targetUser: props.userId });
    }
    setIsclosefriend((prev) => !prev);
  };

  const blacklistHandeler = () => {
    if (isBlacklist) {
      removeFunBlock.mutate({ targetUser: props.userId });
    } else {
      addFuncBlock.mutate({ targetUser: props.userId });
    }
    setIsBlacklist((prev) => !prev);
  };

  return (
    <DropdownMenu dir="rtl">
      <DropdownMenuTrigger asChild>
        <EllipsisVertical className="text-primary cursor-pointer" size="40px" />
      </DropdownMenuTrigger>

      <DropdownMenuContent
        className="w-fit p-4 flex flex-col gap-3 rounded-3xl sm:mr-6 ml-12"
        align="start"
      >
        {/* دوستان نزدیک */}
        {(props.isFollowed || (!isBlacklist && props.isFollowed)) && (
          <DropdownMenuItem
            onSelect={(e) => {
              e.preventDefault();
            }}
          >
            {isclosefriend ? (
              <ModalClosefriend
                onConfirm={closefriendHandeler}
                userId={props.userId}
                followerCount={props.followerCount}
                profilPic={props.profileImage}
              />
            ) : (
              <span className="flex gap-2" onClick={closefriendHandeler}>
                <UserRoundPlus />
                افزودن به دوستان نزدیک
              </span>
            )}
          </DropdownMenuItem>
        )}

        {/* بلک‌لیست */}
        <DropdownMenuItem
          onSelect={(e) => {
            e.preventDefault();
          }}
        >
          {isBlacklist ? (
            <span className="flex gap-2" onClick={blacklistHandeler}>
              <UserRoundX />
              حذف از بلاک‌ها
            </span>
          ) : (
            <ModalBlacklist
              onConfirm={blacklistHandeler}
              userId={props.userId}
              followerCount={props.followerCount}
              profilPic={props.profileImage}
            />
          )}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
