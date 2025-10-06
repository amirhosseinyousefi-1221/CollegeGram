import React, { useEffect, type SetStateAction } from "react";
import { queryClient } from "@/App";
import type { Close, GetPostResponse } from "@/Types/Post";
import type { APIResponse } from "@/Types/Login";
import { Label } from "@radix-ui/react-label";
import * as Switch from "@radix-ui/react-switch";

function NewPostMention({
  mention,
  setMention,
  open,
  setIsCloseFriend,
  postId,
}: {
  open: boolean;
  postId: string;
  mention: string;
  setMention: React.Dispatch<SetStateAction<string>>;
  setIsCloseFriend: React.Dispatch<SetStateAction<Close>>;
}) {
  useEffect(() => {
    if (!open) return;

    const cachedPost = queryClient.getQueryData<APIResponse<GetPostResponse>>([
      "post",
      postId,
    ]);

    if (cachedPost?.data?.mentionedUsers !== undefined) {
      setMention(cachedPost.data.mentionedUsers.join(", "));
      console.log("this is the mention:", cachedPost.data.mentionedUsers);
    }
  }, [open, postId]);

  return (
    <div className="flex flex-col gap-4 w-full">
      <span className="text-sm font-normal flex justify-center">
        :اینجا میتونی دوستات رو منشن کنی
      </span>
      <textarea
        onChange={(e) => setMention(e.target.value)}
        value={mention}
        className="h-19 border border-[#A5A5A5] rounded-[10px] resize-none mt-2 bg-white mx-4 p-3 text-xs"
      />
      <div className="flex items-center gap-2 px-4 justify-end mt-4">
        <Label htmlFor="closeFriend" className="text-sm">
          فقط نمایش به دوستان نزدیک
        </Label>
        <Switch.Root
          id="closeFriend"
          className="w-10 h-6 bg-gray-300 rounded-full relative data-[state=checked]:bg-primary transition-colors"
          onCheckedChange={(checked) =>
            setIsCloseFriend(checked ? "true" : "false")
          }
        >
          <Switch.Thumb className="block w-4 h-4 bg-white rounded-full shadow-md transition-transform translate-x-1 data-[state=checked]:translate-x-5 absolute top-1" />
        </Switch.Root>
      </div>
    </div>
  );
}

export default NewPostMention;
