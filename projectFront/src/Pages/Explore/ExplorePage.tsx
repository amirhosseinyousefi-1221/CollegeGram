import { useRef } from "react";
import { usePaginatedQuery } from "@/Hooks/usePaginatedQuery";
import { useInfiniteScroll } from "@/Hooks/useInfiniteScroll";
import ExplorePageCard from "@/Components/Explore/ExplorePageCard";
import Loading from "@/Layout/Profile/Loading";
import ProfileLayout from "@/Layout/Profile/ProfileLayout";
import type {
  FollowersPostsCard,
  FollowersPostsInfo,
} from "@/Types/ExplorePost";
import type { APIResponse } from "@/Types/Login";
import { useLikePost } from "@/Pages/Profile/api/useLikePost";
import useUnLikePost from "@/Pages/Profile/api/useUnLikePost";
import { useBookmark } from "@/Pages/Profile/api/useBookmark";
import { useUnBookmark } from "@/Pages/Profile/api/useUnBookmark";
import { useNavigate } from "react-router-dom";

export default function ExplorePage() {
  const { mutate: likePost } = useLikePost();
  const { mutate: unlikePost } = useUnLikePost();
  const { mutate: bookmark } = useBookmark();
  const { mutate: unBookmark } = useUnBookmark();
  const navigate = useNavigate();

  const scrollRef = useRef<HTMLDivElement>(null);

  const { data, isLoading, isFetchingNextPage, fetchNextPage, hasNextPage } =
    usePaginatedQuery<APIResponse<FollowersPostsInfo>>({
      queryKey: ["GetExplorePosts"],
      endpoint: "/homepage",
    });

  const posts: FollowersPostsCard[] =
    data?.pages.flatMap((page) => {
      const raw = page.data?.data.posts.data;
      return Array.isArray(raw) ? raw : Object.values(raw ?? {});
    }) ?? [];

  const isEmpty = posts.length === 0;

  const bottomRef = useInfiniteScroll({
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    scrollRef,
  });

  const handleSearchPage = () => {
    navigate("/search");
  };

  return (
    <ProfileLayout>
      {isLoading && <Loading />}

      {!isLoading && !isEmpty && (
        <div
          ref={scrollRef}
          className="overflow-y-auto overflow-x-hidden max-h-screen px-4 py-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {posts.map((post) => (
              <ExplorePageCard
                key={post.postId}
                post={post}
                likePost={likePost}
                unlikePost={unlikePost}
                bookmark={bookmark}
                unBookmark={unBookmark}
              />
            ))}
          </div>

          <div ref={bottomRef as React.Ref<HTMLDivElement>} className="h-10" />

          {isFetchingNextPage && (
            <div className="flex justify-center py-4 text-gray-600">
              در حال بارگذاری...
            </div>
          )}
        </div>
      )}

      {!isLoading && isEmpty && (
        <div className="flex flex-col justify-center items-center gap-8 min-h-[60vh] px-5 sm:px-0">
          <p className="font-bold text-[40px]">سلام به کالج گرام خوش اومدی !</p>
          <span className="text-center text-xl font-bold">
            برای دیدن پست‌ها در این صفحه باید کالج‌گرامی‌ها رو دنبال
            <br />
            کنی. آماده‌ای؟
          </span>
          <button
            className="py-3 px-8 rounded-3xl bg-primary text-white text-sm"
            onClick={handleSearchPage}
          >
            جستجوی کالج‌گرامی‌ها
          </button>
        </div>
      )}
    </ProfileLayout>
  );
}
