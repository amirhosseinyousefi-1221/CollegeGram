import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
} from "@/Components/ui/card";
import { Bookmark, Heart, MessageCircle } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useLikePost } from "@/Pages/Profile/api/useLikePost";
import useUnLikePost from "@/Pages/Profile/api/useUnLikePost";
import { useBookmark } from "@/Pages/Profile/api/useBookmark";
import { useUnBookmark } from "@/Pages/Profile/api/useUnBookmark";
import { useGetPost } from "@/Pages/Profile/api/useGetPost";
import profileAvatar from "@/Assets/Images/profileAvatar.svg";
import ModalEditPost from "@/Components/Posts/ModalEditPost";
import { timeAgoFa } from "@/Lib/commentHelper";

export function PostInfo({
  postId,
  isOpen,
}: {
  postId: string;
  isOpen: boolean;
}) {
  const navigate = useNavigate();
  const { data } = useGetPost(postId, isOpen);
  const post = data?.data;

  const { mutate: likePost } = useLikePost();
  const { mutate: unlikePost } = useUnLikePost();
  const { mutate: bookmark } = useBookmark();
  const { mutate: unBookmark } = useUnBookmark();

  const handleToggleLike = () => {
    post?.isLiked ? unlikePost(postId) : likePost(postId);
  };

  const handleToggleBookmark = () => {
    post?.isBookmarked ? unBookmark(postId) : bookmark(postId);
  };
  const handleComment = () => {
    navigate(`/post/${post?.postId}`);
  };
  const handleNavigateToUser = () => {
    navigate(`/profile/${post?.ownerUsername}`);
  };

  if (!post) return null;

  return (
    <Card className="mt-3 px-3 bg-background sm:mt-0 w-full h-1/2 border-0 shadow-none">
      <header className="w-full">
        <div className="w-full flex flex-row-reverse">
          <div className="flex gap-4 items-center justify-end grow">
            <span
              className="text-black text-base/6 hover:cursor-pointer"
              onClick={handleNavigateToUser}
            >
              {post.ownerUsername}
            </span>
            <img
              className="w-12 h-12 rounded-3xl border border-gray-800 hover:cursor-pointer"
              onClick={handleNavigateToUser}
              src={post.ownerProfilePhoto || profileAvatar}
            />
          </div>
          {post.isOwner && (
            <ModalEditPost postId={postId} postPhotos={post.postPhotos} />
          )}
        </div>
      </header>
      <span dir="rtl" className="text-[11px] font-normal">
        {timeAgoFa(post.created_at)}
      </span>
      <main className="text-sm/8 [direction:rtl] flex flex-col gap-4">
        <p className="overflow-y-auto overflow-x-hidden h-auto max-h-45">
          {post.caption}
        </p>
        <div className="flex gap-2 mt-2">
          {post.mentionedUsers?.map((user, index) => (
            <div
              className="px-2 rounded-sm bg-[#F6881F] text-white"
              key={index}
            >
              <Link className="text-sm/4" to={`/profile/${user}`}>
                {user}
              </Link>
            </div>
          ))}
        </div>
      </main>
      <footer className="flex gap-4">
        <div className="flex flex-col items-center gap-2">
          <button onClick={handleToggleBookmark}>
            <Bookmark
              className="text-primary cursor-pointer"
              fill={post.isBookmarked ? "#EA5A69" : "none"}
              stroke={post.isBookmarked ? "#EA5A69" : "currentColor"}
            />
          </button>
          <span className="text-primary">{post.bookmarkedCount}</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <button onClick={handleToggleLike}>
            <Heart
              className="text-primary cursor-pointer"
              fill={post.isLiked ? "#EA5A69" : "none"}
              stroke={post.isLiked ? "#EA5A69" : "currentColor"}
            />
          </button>
          <span className="text-primary">{post.likeCount}</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <button onClick={handleComment}>
            <MessageCircle className="text-primary cursor-pointer" />
          </button>
          <span className="text-primary">{post.commentCount}</span>
        </div>
      </footer>
    </Card>
  );
}

export default PostInfo;
