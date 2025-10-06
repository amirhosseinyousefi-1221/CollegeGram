import { useRef } from "react";
import ProfileLayout from "@/Layout/Profile/ProfileLayout";
import { usePaginatedQuery } from "@/Hooks/usePaginatedQuery";
import { useInfiniteScroll } from "@/Hooks/useInfiniteScroll";
import type { APIResponse } from "@/Types/Login";
import type { GetMnetionsResponse } from "@/Types/Mentions";
import PostCard from "../Saved/PostCard";
import Loading from "@/Layout/Profile/Loading";

export default function TaggedPage() {
  const {
    data,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
    isLoading,
    isFetching,
  } = usePaginatedQuery<APIResponse<GetMnetionsResponse>>({
    queryKey: ["GetTaggedPosts"],
    endpoint: "/mentionPage",
  });
  console.log(data);
  const scrollRef = useRef<HTMLDivElement>(null);

  const bottomRef = useInfiniteScroll({
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    scrollRef,
  });

  const posts =
    data?.pages.flatMap((page) => page.data?.data?.posts.data ?? []) ?? [];

  const isEmpty = data?.pages[0].data?.data?.posts ? false : true;

  return (
    <ProfileLayout>
      {isLoading || isFetching ? (
        <Loading />
      ) : isEmpty ? (
        <div className="flex flex-col items-center sm:justify-center min-h-screen gap-6">
          <p className="text-[40px] font-bold">هنوز کسی تگ‌ات نکرده!</p>
          <span className="text-center text-[20px] font-bold">
            اینجا تمام پست‌هایی که توشون تگ‌ شدی رو <br />
            می‌تونی ببینی.
          </span>
        </div>
      ) : (
        <div
          ref={scrollRef}
          className="flex flex-col gap-4 sm:px-0 sm:mr-16 sm:ml-4 overflow-y-auto px-8"
        >
          <h1 className="font-bold text-2xl">تگ‌شده‌ها</h1>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-x-5 gap-y-8 px-8 sm:px-0">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}

            {/* Skeleton loaders for smoother UX */}
            {isFetchingNextPage &&
              Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={`skeleton-${i}`}
                  className="animate-pulse bg-gray-200 rounded-lg h-[485px] col-span-1"
                />
              ))}

            {/* Sentinel for infinite scroll */}
            <div ref={bottomRef} style={{ height: 1 }} />
          </div>
        </div>
      )}
    </ProfileLayout>
  );
}
