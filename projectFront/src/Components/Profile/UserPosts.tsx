import { useInfiniteScroll } from "@/Hooks/useInfiniteScroll";

import Loading from "@/Layout/Profile/Loading";
import type { APIResponse } from "@/Types/Login";
import { useRef } from "react";
import { ModalPost } from "../Posts/ModalPost";
import { usePaginatedPostsQuery } from "@/Pages/Profile/api/usePaginatedPostsQuery";
import type { getPostsResponse } from "@/Types/Post";
import { useQueryClient } from "@tanstack/react-query";

export default function UserPosts() {
  const {
    data,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
    isLoading,
    isFetching,
  } = usePaginatedPostsQuery<APIResponse<getPostsResponse>>({
    queryKey: ["GetUserPosts"],
    endpoint: "/getposts",
    limit: 9,
  });

  const scrollRef = useRef<HTMLDivElement>(null);

  const bottomRef = useInfiniteScroll({
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    scrollRef,
  });

  const isEmpty = !data?.pages?.some(
    (page) => (page?.data?.response?.data?.posts.length ?? 0) > 0
  );
  const posts =
    data?.pages.flatMap((page) => page?.data?.response?.data?.posts ?? []) ??
    [];
  const status = data?.pages[0].data?.response?.status;
  return (
    <>
      {isLoading || isFetching ? (
        <Loading />
      ) : isEmpty && status === "public" ? (
        <div className="flex flex-col items-center sm:justify-center h-full gap-6">
          <p className="text-2xl font-bold">هنوز پستی وجود نداره</p>
        </div>
      ) : isEmpty && status === "private" ? (
        <div className="flex flex-col items-center sm:justify-center h-full gap-6">
          <p className="text-2xl font-bold">برای دیدن پست ها باید فالو کنی!</p>
        </div>
      ) : isEmpty && status === "block" ? (
        <div className="flex flex-col items-center sm:justify-center h-full gap-6">
          <p className="text-2xl font-bold">
            نمیتونی دنبالش کنی چون نمیخواد دوست تو باشه
          </p>
        </div>
      ) : (
        <div
          ref={scrollRef}
          className="flex flex-col gap-4 sm:px-0 sm:mr-16 sm:ml-4 overflow-y-auto px-8"
        >
          <div className="grid grid-cols-2 sm:grid-cols-3 sm:px-0 gap-y-4 gap-x-2 sm:gap-x-5 sm:gap-y-8">
            {posts.map((post) => (
              <ModalPost
                photoLink={post.firstImage}
                postId={post.id}
                key={post.id}
              />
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
    </>
  );
}
