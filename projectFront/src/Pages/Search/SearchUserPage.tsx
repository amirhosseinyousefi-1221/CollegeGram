import SearchUserCard from "@/Components/Search/SearchUserCard";
import { useInfiniteScroll } from "@/Hooks/useInfiniteScroll";
import { usePaginatedQuerySearch } from "@/Pages/Search/api/usePaginatedQuerySearch";
import Loading from "@/Layout/Profile/Loading";
import type { APIResponse } from "@/Types/Login";
import type { serachUsersResponse } from "@/Types/Search";
import { useRef } from "react";
import { useFollow } from "@/Pages/Profile/api/useFollow";
import { useUnfollow } from "@/Pages/Profile/api/useUnFollow";

function SearchUserPage({ debouncedQuery }: { debouncedQuery: string }) {
  const { mutate: followUser } = useFollow();
  const { mutate: unFollowUser } = useUnfollow();

  const { data, hasNextPage, isFetchingNextPage, fetchNextPage, isLoading } =
    usePaginatedQuerySearch<APIResponse<serachUsersResponse>>({
      queryKey: ["GetSearchedUsers", debouncedQuery],
      endpoint: "/searchUsers",
      limit: 12,
      query: { userSearchQuery: debouncedQuery },
      responseKey: "usersInfo",
    });

  const usersList = data?.pages.flatMap((page: any) => page.data ?? []) ?? [];
  const users = usersList.flatMap((list) => list.usersInfo.data);
  const scrollRef = useRef<HTMLDivElement>(null);

  const bottomRef = useInfiniteScroll({
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    scrollRef,
  });

  const isEmpty = !data?.pages?.some(
    (page) => (page.data?.usersInfo.data.length ?? 0) > 0
  );
  return (
    <div className="w-full">
      {isLoading ? (
        <Loading />
      ) : isEmpty ? (
        <div className="flex flex-col  min-h-[300px] gap-6">
          <p className="text-2xl font-bold">کاربر مورد نظر یافت نشد</p>
        </div>
      ) : (
        <div
          ref={scrollRef}
          className="flex flex-col gap-4 sm:px-0 sm:ml-4 overflow-y-auto h-[calc(100vh-150px)]  sm:pb-35 pb-40 "
        >
          <div className="flex flex-col  md:grid md:grid-cols-3 md:gap-4 pl-16">
            {users.map((user, index) => (
              <SearchUserCard
                key={index}
                user={user}
                followUser={followUser}
                unFollowUser={unFollowUser}
              />
            ))}

            {isFetchingNextPage &&
              Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={`skeleton-${i}`}
                  className="animate-pulse bg-gray-200 rounded-lg h-[485px] col-span-1 sm:col-span-1"
                />
              ))}
          </div>
          <div className="h-40" />
          <div ref={bottomRef} style={{ height: 1 }} />
        </div>
      )}
    </div>
  );
}

export default SearchUserPage;
