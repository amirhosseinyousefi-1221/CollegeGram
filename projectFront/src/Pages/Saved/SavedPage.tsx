import { useRef } from "react";
import ProfileLayout from "@/Layout/Profile/ProfileLayout";
import { usePaginatedQuery } from "@/Hooks/usePaginatedQuery";
import { useInfiniteScroll } from "@/Hooks/useInfiniteScroll";
import PostCard from "./PostCard";
import type { APIResponse } from "@/Types/Login";
import type { GetBookmarksResponse } from "@/Types/Bookmarks";
import Loading from "@/Layout/Profile/Loading";

export default function SavedPage() {
  const {
    data,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
    isLoading,
    isFetching,
  } = usePaginatedQuery<APIResponse<GetBookmarksResponse>>({
    queryKey: ["GetBookmarks"],
    endpoint: "/bookmarkPage",
  });

  const scrollRef = useRef<HTMLDivElement>(null);

  const bottomRef = useInfiniteScroll({
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    scrollRef,
  });

  const isEmpty = !data?.pages?.some(
    (page) => (page.data?.data?.posts.data.length ?? 0) > 0
  );

  const posts =
    data?.pages.flatMap((page) => page.data?.data?.posts.data ?? []) ?? [];

  return (
    <ProfileLayout>
      {isLoading || isFetching ? (
        <Loading />
      ) : isEmpty ? (
        <div className="flex flex-col items-center justify-center min-h-screen gap-6">
          <p className="text-2xl font-bold">هیچ پستی ذخیره نشده است</p>
          <span className="text-center text-lg">
            برای ذخیره کردن پست‌ها، روی آیکون بوکمارک در کنار هر پست کلیک کن.
          </span>
        </div>
      ) : (
        <div
          ref={scrollRef}
          className="flex flex-col gap-4 sm:px-0 sm:mr-16 sm:ml-4 overflow-y-auto px-8"
        >
          <h1 className="font-bold text-2xl">ذخیره‌ها</h1>
          <div className="grid grid-cols-2 sm:grid-cols-3 sm:px-0 gap-y-4 gap-x-2 sm:gap-x-5 sm:gap-y-8">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}

            {isFetchingNextPage &&
              Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={`skeleton-${i}`}
                  className="animate-pulse bg-gray-200 rounded-lg h-[485px] col-span-1 sm:col-span-1"
                />
              ))}

            <div ref={bottomRef} style={{ height: 1 }} />
          </div>
        </div>
      )}
    </ProfileLayout>
  );
}
