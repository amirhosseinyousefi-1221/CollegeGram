import { useEffect, useRef } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";
import type { APIResponse } from "@/Types/Login";
import type { INotification, MyNotifications } from "@/Types/Notifications";
import OthersNotificationCard from "./OthersNotificationCard";
import { usePaginatedQueryForNotif } from "@/Pages/Notifications/api/usePaginatedQueryForNotif";

function FriendsNotif() {
  const parentRef = useRef<HTMLDivElement>(null);

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } =
    usePaginatedQueryForNotif<APIResponse<MyNotifications>>({
      queryKey: ["getFriendsNotifications"],
      endpoint: "/othernotification",
      limit: 8,
    });

  const notifications: INotification[] = data
    ? data.pages.flatMap((item) => item.data?.data?.data ?? [])
    : [];

  const rowVirtualizer = useVirtualizer({
    count: hasNextPage ? notifications.length + 1 : notifications.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 90,
    overscan: 5,
  });
  console.log(data?.pages[0].data?.data.nextPage);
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
  }, [lastItem, notifications.length, hasNextPage, isFetchingNextPage]);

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
            if (!notification) return null; // 👈 Prevent crash

            return (
              <div
                key={virtualRow.key}
                ref={rowVirtualizer.measureElement}
                data-index={virtualRow.index}
                style={{ minHeight: 90 }}
              >
                <OthersNotificationCard notification={notification} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default FriendsNotif;
