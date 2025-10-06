import { useRef } from "react";
import { useInfiniteScroll } from "@/Hooks/useInfiniteScroll";
import type { APIResponse } from "@/Types/Login";
import Loading from "@/Layout/Profile/Loading";
import PostCard from "../Saved/PostCard";
import { usePaginatedQuerySearch } from "./api/usePaginatedQuerySearch";
import type { SerachPostsResponse } from "@/Types/Search";
import clsx from "clsx";

function SearchPostPage({ debouncedQuery }: { debouncedQuery: string }) {
  const { data, hasNextPage, isFetchingNextPage, fetchNextPage, isLoading } =
    usePaginatedQuerySearch<APIResponse<SerachPostsResponse>>({
      queryKey: ["GetSearchedPosts", debouncedQuery],
      endpoint: "/searchPosts",
      limit: 18,
      query: { postSearchQuery: debouncedQuery },
      responseKey: "postsInfo",
    });

  const scrollRef = useRef<HTMLDivElement>(null);

  const bottomRef = useInfiniteScroll({
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    scrollRef,
  });

  const isEmpty = !data?.pages?.some(
    (page) => (page.data?.postsInfo.data.length ?? 0) > 0
  );

  const postsList = data?.pages.flatMap((page: any) => page.data ?? []) ?? [];
  const posts = postsList.flatMap((list) => list.postsInfo.data);
  return (
    <>
      {isLoading ? (
        <Loading />
      ) : isEmpty ? (
        <div className="flex flex-col items-center justify-center min-h-[300px] gap-6">
          <p className="text-2xl font-bold">
            هیچ پستی با تگ مورد نظر شما یافت نشد.
          </p>
          <span className="text-center text-lg">
            لطفا تگ دیگه ای رو امتحان کنین.
          </span>
        </div>
      ) : (
        <div
          ref={scrollRef}
          className="flex flex-col pb-25 sm:pb-0 gap-4 sm:px-0  sm:ml-4 px-8 overflow-y-auto max-h-[calc(100vh-278px)] sm:pl-16"
        >
          <div className="grid grid-cols-12">
            {posts.map((post, i) => (
              <div
                key={post.id}
                className={clsx(
                  i == 0 && "max-sm:col-span-12",
                  1 <= i && i <= 2 && "max-sm:col-span-6",
                  i < 3 && "sm:col-span-4",
                  i >= 3 && i < 6 && "max-sm:col-span-4",
                  i >= 3 && i < 7 && "sm:col-span-3",
                  i >= 7 && "sm:col-span-2",
                  i >= 6 && "col-span-3"
                )}
              >
                <PostCard post={post} />
              </div>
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

export default SearchPostPage;
