import { PostCarousel } from "@/Components/Posts/PostCarousel";
import ProfileLayout from "@/Layout/Profile/ProfileLayout";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import type { GetPostResponse } from "@/Types/Post";
import { useGetPostPage } from "@/Pages/Profile/api/useGetPost";
import { useParams } from "react-router-dom";
import PostInfo from "@/Components/Posts/PostInfo";
import CommentSection from "@/Components/Comments/CommentSection";

export default function PostPage() {
  const { postId } = useParams();
  const [postInfo, setPostInfo] = useState<GetPostResponse | null>(null);
  const queryClient = useQueryClient();
  const { data, isSuccess } = useGetPostPage(postId);

  useEffect(() => {
    if (isSuccess && data?.data) {
      setPostInfo(data.data);
    }
  }, [isSuccess, data]);

  useEffect(() => {
    const unsubscribe = queryClient.getQueryCache().subscribe(() => {
      const updated = queryClient.getQueryData<{ data: GetPostResponse }>([
        "post",
        postId,
      ]);
      if (updated?.data) {
        setPostInfo(updated.data);
      }
    });
    return unsubscribe;
  }, [postId, queryClient]);

  return (
    <ProfileLayout>
      <div
        dir="ltr"
        className="w-full sm:h-full h-auto flex flex-col sm:flex-row-reverse justify-between overflow-y-auto sm:overflow-hidden"
      >
        <div className="sm:w-1/2 sm:h-full h-screen w-full flex justify-center">
          {postInfo && <PostCarousel postPhotos={postInfo.postPhotos} />}
        </div>
        <div className="sm:w-1/2 sm:h-full w-full h-screen flex flex-col sm:gap-2 gap-12">
          {postInfo && <PostInfo postId={postInfo.postId} isOpen={true} />}
          <div className="sm:h-1/2 h-full">
            <CommentSection postId={postInfo?.postId ?? ""} />
          </div>
        </div>
      </div>
    </ProfileLayout>
  );
}
