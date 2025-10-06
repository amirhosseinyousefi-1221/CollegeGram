import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/Components/ui/dialog";
import { Button } from "@/Components/ui/button";
import { CirclePlus } from "lucide-react";
import ProgressBar from "./ProgressBar";
import PhotoUploader from "./NewPostPhotoUploader";
import NewPostCaption from "./NewPostCaption";
import NewPostMention from "./NewPostMention";
import { useState } from "react";
import type { Stages } from "@/Types/Profile";
import { useNewPost } from "@/Pages/Profile/api/useNewPost";
import errorIcon from "@/Assets/Images/errorIcon.svg";
import { toast } from "sonner";
import { handleRegret } from "@/Hooks/useEmptyPostModals";
import { queryClient } from "@/App";
import type { Close } from "@/Types/Post";

export default function ModalNewPost() {
  const [open, setOpen] = useState(false);
  const [stage, setStage] = useState<Stages>(1);
  const [images, setImages] = useState<File[]>([]);
  const [caption, setCaption] = useState<string>("");
  const [mention, setMention] = useState<string>("");
  const [imagesExist, setimagesExist] = useState<boolean>(true);
  const [isCloseFriend, setIsCloseFriend] = useState<Close>("false");
  const { mutate: createPost } = useNewPost();

  const handleNextStage = () => {
    if (stage === 1) {
      if (images.length > 0) setStage(2);
      else {
        setimagesExist(false);
      }
    } else if (stage === 2) {
      setStage(3);
    } else {
      createPost(
        { postImages: images, caption, mention, isCloseFriend },
        {
          onSuccess: () => {
            toast.success("پست جدیدت ثبت شد", {
              style: {
                backgroundColor: "#4CAF50",
                color: "white",
              },
            });
            setOpen(false);
            handleRegret(
              setStage,
              setimagesExist,
              setImages,
              setCaption,
              setMention
            );
            queryClient.invalidateQueries({ queryKey: ["GetUserPosts"] });
          },
        }
      );
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          onClick={() => setOpen(true)}
          className="rounded-full w-full h-full"
        >
          <CirclePlus />
          <span className="hidden sm:flex">ایجاد پست جدید</span>
        </Button>
      </DialogTrigger>

      <DialogContent
        className="w-full h-full sm:w-6/12 sm:h-8/12 flex flex-col"
        onInteractOutside={(e) => e.preventDefault()}
        onEscapeKeyDown={(e) => e.preventDefault()}
      >
        <DialogHeader className="sm:h-5/12 h-2/12 flex justify-center items-center">
          <DialogTitle className="w-full h-full">
            <ProgressBar stage={stage} />
          </DialogTitle>
        </DialogHeader>

        <div className="w-full sm:h-full h-9/12 sm:px-10 flex flex-col gap-10">
          {stage === 1 ? (
            <PhotoUploader
              setImages={setImages}
              images={images}
              setimagesExist={setimagesExist}
            />
          ) : stage === 2 ? (
            <NewPostCaption setCaption={setCaption} caption={caption} />
          ) : (
            <NewPostMention
              setMention={setMention}
              mention={mention}
              setIsCloseFriend={setIsCloseFriend}
            />
          )}
        </div>
        {stage === 1 && !imagesExist && (
          <div className="flex gap-2 justify-end">
            <span className="text-red-500 text-sm flex justify-end">
              پست نمیتواند بدون عکس باشد
            </span>
            <img src={errorIcon} className="w-4 h-4" />
          </div>
        )}
        <DialogFooter className="flex flex-row justify-between gap-4 sm:h-2/12 sm:border-none border-t-2 border-slate-300 pt-3">
          <DialogClose asChild>
            <Button
              onClick={() =>
                handleRegret(
                  setStage,
                  setimagesExist,
                  setImages,
                  setCaption,
                  setMention
                )
              }
              className=" hover:bg-slate-200 text-black bg-[#F5F5F5] shadow-none"
            >
              پشیمون شدم
            </Button>
          </DialogClose>

          <Button onClick={handleNextStage}>
            {stage === 3 ? "ثبت و انتشار پست" : "بعدی"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
