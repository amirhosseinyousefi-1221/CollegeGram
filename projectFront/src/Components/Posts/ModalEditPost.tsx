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
import { Pencil } from "lucide-react";
import { useState } from "react";
import type { Stages } from "@/Types/Profile";
import errorIcon from "@/Assets/Images/errorIcon.svg";
import { toast } from "sonner";
import { useEditPost } from "@/Pages/Profile/api/useEditPost";
import ProgressBar from "@/Components/Posts/ProgressBar";
import EditPhotoUploader from "@/Components/Posts/EditPostPhotoUploader";
import { handleRegret } from "@/Hooks/useEmptyPostModals";
import { queryClient } from "@/App";
import EditPostCaption from "./EditPostCaption";
import EditPostMention from "./EditPostMention";
import type { Close } from "@/Types/Post";

export default function ModalEditPost({
  postId,
  postPhotos,
}: {
  postId: string;
  postPhotos: string[];
}) {
  const [open, setOpen] = useState(false);
  const [stage, setStage] = useState<Stages>(1);
  const [urls, setUrls] = useState<string[]>(postPhotos);
  const [images, setImages] = useState<File[]>([]);
  const [caption, setCaption] = useState<string>("");
  const [mention, setMention] = useState<string>("");
  const [isCloseFriend, setIsCloseFriend] = useState<Close>("false");
  const [imagesExist, setimagesExist] = useState<boolean>(true);

  const { mutate: editPost } = useEditPost(postId);
  const handleNextStage = () => {
    if (stage === 1) {
      if (images.length > 0 || urls.length > 0) setStage(2);
      else {
        setimagesExist(false);
      }
    } else if (stage === 2) {
      setStage(3);
    } else {
      editPost(
        {
          postId,
          urls,
          images,
          caption,
          mentionedUsers: mention,
          isCloseFriend,
        },
        {
          onSuccess: () => {
            toast.success("پست با موفقیت ویرایش شد", {
              style: {
                backgroundColor: "#4CAF50",
                color: "white",
              },
            });

            queryClient.invalidateQueries({ queryKey: ["getUserPosts"] });
            handleRegret(
              setStage,
              setimagesExist,
              setImages,
              setCaption,
              setMention
            );
            setOpen(false);
            queryClient.invalidateQueries({ queryKey: ["post", postId] });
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
          className="rounded-[100px] bg-primary text-white flex  justify-center items-center px-4 gap-2 my-2"
        >
          <span className="hidden sm:flex">ویرایش پست</span>
          <Pencil />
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
            <EditPhotoUploader
              setImages={setImages}
              images={images}
              url={urls}
              setUrl={setUrls}
              setimagesExist={setimagesExist}
            />
          ) : stage === 2 ? (
            <EditPostCaption
              setCaption={setCaption}
              open={open}
              postId={postId}
              caption={caption}
            />
          ) : (
            <EditPostMention
              setMention={setMention}
              mention={mention}
              open={open}
              postId={postId}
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
              className=" hover:bg-slate-200 text-black bg-[#F5F5F5]"
            >
              پشیمون شدم
            </Button>
          </DialogClose>

          <Button onClick={handleNextStage}>
            {stage === 3 ? "ویرایش پست" : "بعدی"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
