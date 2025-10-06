import React, { useEffect, useState, type SetStateAction } from "react";
import EmojiPicker from "emoji-picker-react";
import addEmoji from "@/Assets/Images/addEmoji.svg";
import { queryClient } from "@/App";
import type { APIResponse } from "@/Types/Login";
import type { GetPostResponse } from "@/Types/Post";

function NewPostCaption({
  setCaption,
  open,
  postId,
  caption,
}: {
  open: boolean;
  postId: string;
  caption: string;
  setCaption: React.Dispatch<SetStateAction<string>>;
}) {
  useEffect(() => {
    if (!open) return;

    const cachedPost = queryClient.getQueryData<APIResponse<GetPostResponse>>([
      "post",
      postId,
    ]);

    if (cachedPost?.data?.caption !== undefined) {
      setCaption(cachedPost.data.caption);
      console.log("this is the caption:", cachedPost.data.caption);
    }
  }, [open, postId]);

  const [showPicker, setShowPicker] = useState(false);
  return (
    <div className="w-full h-full flex flex-col gap-4 items-center ">
      <span className="w-full h-fit flex justify-center font-normal text-base">
        : کپشن مورد نظرت رو بنویس
      </span>
      <div className="w-full flex flex-col gap-2 ">
        <div className="w-full h-fit flex justify-between relative">
          <div>
            <button onClick={() => setShowPicker((prev) => !prev)}>
              <img className="w-6 h-6" src={addEmoji} />
            </button>
            {showPicker && (
              <div className="z-10 absolute top-4 left-2 ">
                <EmojiPicker
                  skinTonesDisabled
                  height={500}
                  width={400}
                  searchDisabled
                  lazyLoadEmojis
                  onEmojiClick={(emojiData) =>
                    setCaption((prev) => prev + emojiData.emoji)
                  }
                />
              </div>
            )}
          </div>
          <span className="font-medium text-base">کپشن</span>
        </div>
        <textarea
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          className="border border-[#A5A5A5] rounded-[10px] w-full h-46 resize-none py-2 px-4 z-0 bg-white"
        />
      </div>
    </div>
  );
}

export default NewPostCaption;
