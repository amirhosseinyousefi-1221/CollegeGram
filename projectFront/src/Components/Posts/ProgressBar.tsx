import blackTik from "@/Assets/Images/blackTik.svg";
import captionDot from "@/Assets/Images/captionDot.svg";

import { cn } from "@/Lib/utils";
import type { IProgressBar } from "@/Types/Profile";

export default function ProgressBar({ stage }: IProgressBar) {
  const stageNumber = stage % 4;
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="flex flex-col gap-1 items-center">
        <div
          className={cn(
            "w-5 h-5 rounded-full border",
            stageNumber >= 1 ? " border-black" : " border-[#A5A5A5]"
          )}
        >
          <img
            className={cn(
              "w-full h-full ",
              stageNumber >= 1 ? "block" : "hidden"
            )}
            src={stageNumber === 1 ? captionDot : blackTik}
          />
        </div>
        <span
          className={cn(
            "text-[10px]/4 ",
            stageNumber >= 1 ? "font-bold text-black" : "text-[#A5A5A5]"
          )}
        >
          عکس
        </span>
      </div>
      <div
        className={cn(
          "w-11 h-0 border  mb-5  ",
          stageNumber >= 2 ? " border-black" : " border-[#A5A5A5]"
        )}
      ></div>
      <div className="flex flex-col gap-1 items-center">
        <div
          className={cn(
            "w-5 h-5 rounded-full border",
            stageNumber >= 2 ? " border-black" : " border-[#A5A5A5]"
          )}
        >
          <img
            className={cn(
              "w-full h-full ",
              stageNumber >= 2 ? "block" : "hidden"
            )}
            src={stageNumber === 2 ? captionDot : blackTik}
          />
        </div>
        <span
          className={cn(
            "text-[10px]/4 ",
            stageNumber >= 2 ? "font-bold text-black" : "text-[#A5A5A5]"
          )}
        >
          متن
        </span>
      </div>
      <div
        className={cn(
          "w-11 h-0 border border-black mb-5  -ml-1  ",
          stageNumber === 3 ? " border-black" : " border-[#A5A5A5]"
        )}
      ></div>
      <div className="flex flex-col gap-1 items-center">
        <div
          className={cn(
            "w-5 h-5 rounded-full border",
            stageNumber >= 3 ? " border-black" : " border-[#A5A5A5]"
          )}
        >
          { stageNumber === 3 && <img
            className={cn(
              "w-full h-full ",
              stageNumber >= 3 ? "block" : "hidden"
            )}
            src={captionDot}
          />}
        </div>
        <span
          className={cn(
            "text-[10px]/4 ",
            stageNumber >= 3 ? "font-bold text-black" : "text-[#A5A5A5]"
          )}
        >
          تنظیمات
        </span>
      </div>
    </div>
  );
}
