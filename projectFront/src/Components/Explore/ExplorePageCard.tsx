import type { FollowersPostsCard } from "@/Types/ExplorePost";
import { Card, CardContent, CardFooter } from "@/Components/ui/card";
import { Bookmark, Heart, MessageCircle } from "lucide-react";

import profileAvatar from "@/Assets/Images/profileAvatar.svg";
import { useNavigate } from "react-router-dom";

function ExplorePageCard({
  post,
  likePost,
  unlikePost,
  bookmark,
  unBookmark,
}: {
  post: FollowersPostsCard;
  likePost: (postId: string) => void;
  unlikePost: (postId: string) => void;
  bookmark: (postId: string) => void;
  unBookmark: (postId: string) => void;
}) {
  const navigate = useNavigate();

  const handleToggleLike = () => {
    post?.isLiked ? unlikePost(post.postId) : likePost(post.postId);
  };

  const handleToggleBookmark = () => {
    post?.isBookmarked ? unBookmark(post.postId) : bookmark(post.postId);
  };

  const handleNavigate = () => {
    navigate(`/post/${post.postId}`);
  };

  return (
    <Card className="rounded-3xl border border-[#A5A5A5] bg-white py-0 sm:py-0 sm:min-w-76">
      <CardContent className=" sm:px-0">
        <img
          src={post.postPhoto}
          className="w-full h-76 object-cover rounded-t-3xl"
          onClick={handleNavigate}
          loading="lazy"
        />
        <div className="flex gap-4 flex-row-reverse justify-end mr-6 pt-4">
          <div className="flex items-center ">
            <button onClick={handleToggleBookmark}>
              <Bookmark
                className="text-primary cursor-pointer"
                fill={post.isBookmarked ? "#EA5A69" : "none"}
                stroke={post.isBookmarked ? "#EA5A69" : "black"}
                strokeWidth={2}
              />
            </button>
            <span className="text-black mr-2">{post.bookmarkedCount}</span>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={handleToggleLike}>
              <Heart
                className="text-primary cursor-pointer"
                fill={post.isLiked ? "#EA5A69" : "none"}
                stroke={post.isLiked ? "#EA5A69" : "black"}
                strokeWidth={2}
              />
            </button>
            <span className="text-black">{post.likeCount}</span>
          </div>
          <div className="flex  items-center gap-2">
            <button>
              {/* go to post page */}
              <MessageCircle
                className="text-black cursor-pointer"
                onClick={handleNavigate}
                strokeWidth={2}
              />
            </button>
            <span className="text-black">{post.commentsCount}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="sm:px-0 sm:pr-4 py-4 sm:pl-8">
        <div className="flex gap-2 flex-row-reverse">
          <div className="flex flex-col w-full mr-2 gap-2">
            <span
              className="[direction:rtl] text-[13px]/5 font-bold hover:cursor-pointer"
              onClick={() => {
                navigate(`/profile/${post.username}`);
              }}
            >
              {post.username}
            </span>
            <div className="flex gap-2 items-center">
              <span className="[direction:rtl] text-[11px]/5 ">
                {post.followersCount + ""}
              </span>
              <span>دنبال کننده</span>
            </div>
          </div>
          <div className="flex justify-center items-center w-18 ">
            <img
              src={
                post.ownerProfilePhoto ? post.ownerProfilePhoto : profileAvatar
              }
              onClick={() => {
                navigate(`/profile/${post.username}`);
              }}
              className="rounded-full w-full  border border-gray-700 aspect-square hover:cursor-pointer"
              alt="profile"
            />
          </div>
        </div>
      </CardFooter>
    </Card>
  );
}

export default ExplorePageCard;
