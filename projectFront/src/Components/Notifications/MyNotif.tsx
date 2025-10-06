import { useEffect, useRef } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";
import { usePaginatedQuery } from "@/Hooks/usePaginatedQuery";
import NotificationCard from "./MyNotificationCard";
import type { APIResponse } from "@/Types/Login";
import type { INotification, MyNotifications } from "@/Types/Notifications";

function MyNotif() {
  const parentRef = useRef<HTMLDivElement>(null);

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } =
    usePaginatedQuery<APIResponse<MyNotifications>>({
      queryKey: ["getMyNotifications"],
      endpoint: "/getnotification",
      limit: 8,
    });

  const notifications: INotification[] = data
    ? data.pages.flatMap((item) => item.data?.data?.data ?? [])
    : [];

  const rowVirtualizer = useVirtualizer({
    count: notifications.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 90,
    overscan: 5,
  });

  const virtualItems = rowVirtualizer.getVirtualItems();
  const lastItem = virtualItems[virtualItems.length - 1];

  useEffect(() => {
    if (!lastItem) return;
    if (
      lastItem.index >= notifications.length - 1 &&
      hasNextPage &&
      !isFetchingNextPage
    ) {
      fetchNextPage();
    }
  }, [lastItem, hasNextPage, isFetchingNextPage]);

  return (
    <div
      ref={parentRef}
      style={{
        height: "100vh",
        overflowY: "auto",
        width: "90%",
        paddingBottom: "250px",
      }}
    >
      <div
        style={{
          height: rowVirtualizer.getTotalSize(),
          width: "100%",
          position: "relative",
        }}
      >
        <div
          style={{
            transform: `translateY(${virtualItems[0]?.start ?? 0}px)`,
          }}
        >
          {virtualItems.map((virtualRow) => {
            const notification = notifications[virtualRow.index];

            if (!notification) {
              return isFetchingNextPage ? (
                <div
                  key={virtualRow.key}
                  style={{ minHeight: 90 }}
                  className="flex items-center justify-center text-gray-400"
                >
                  در حال بارگذاری...
                </div>
              ) : null;
            }

            return (
              <div
                key={virtualRow.key}
                ref={rowVirtualizer.measureElement}
                data-index={virtualRow.index}
                style={{ minHeight: 90 }}
              >
                <NotificationCard notification={notification} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default MyNotif;
