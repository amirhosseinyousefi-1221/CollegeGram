import { useState } from "react";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
} from "@/Components/ui/dialog";
import { useGetPost } from "@/Pages/Profile/api/useGetPost";
import { PostCarousel } from "@/Components/Posts/PostCarousel";
import PostInfo from "@/Components/Posts/PostInfo";
import { Expand } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function ModalPost(props: { photoLink: string; postId: string }) {
  const [isOpen, setOpen] = useState(false);
  const navigate = useNavigate();

  const { data, isSuccess } = useGetPost(props.postId, isOpen);

  const navigateHandler = () => {
    navigate(`/post/${props.postId}`);
  };

  const handleClick = () => {
    if (window.innerWidth < 640) {
      navigateHandler();
    } else {
      setOpen(true);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          onClick={handleClick}
          className="w-[90%] aspect-square cursor-pointer object-cover rounded-t-3xl"
        >
          <img
            src={props.photoLink}
            className="w-full h-full rounded-3xl aspect-square"
          />
        </button>
      </DialogTrigger>

      <DialogContent className="w-full p-10 !max-w-[95vw] sm:!max-w-[95vw] flex flex-col h-7/8 items-center">
        <DialogHeader className="h-1/12 w-full justify-center">
          <Expand
            className="h-10 w-10 text-red-500 cursor-pointer"
            onClick={navigateHandler}
          />
        </DialogHeader>
        <div className="w-full h-11/12 flex flex-col-reverse sm:flex-row justify-between">
          <div className="w-1/2 h-full">
            {isSuccess && data?.data && (
              <PostInfo postId={props.postId} isOpen={isOpen} />
            )}
          </div>
          <div className="sm:w-1/2 w-full h-full flex justify-center">
            {isSuccess && data?.data && (
              <PostCarousel postPhotos={data.data.postPhotos} />
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
