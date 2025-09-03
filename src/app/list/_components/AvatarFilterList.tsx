"use client";

import { useListStore } from "@/stores";
import InfiniteScroll from "react-infinite-scroll-component";
import LoadingSpinner from "@/app/_components/LoadingSpinner";
import { ScrollArea } from "@/app/_components/ui/scroll-area";
import { AVATAR_PART_ORDER_TYPE, SLOT } from "@/lib/enum";
import AvatarIcon from "@/app/_components/AvatarIcon";
import { useAvatarPartListQuery } from "../hooks/useAvatarPartListQuery";

export default function AvatarFilterList() {
  const selectedJob = useListStore((state) => state.selectedJob);
  const searchQuery = useListStore((state) => state.searchQuery);
  const selectedSlot = useListStore((state) => state.selectedSlot);
  const selectedAvatarParts = useListStore(
    (state) => state.selectedAvatarParts
  );
  const setSelectedAvatarParts = useListStore(
    (state) => state.setSelectedAvatarParts
  );
  const deleteSelectedAvatarPart = useListStore(
    (state) => state.deleteSelectedAvatarPart
  );

  const { data, fetchNextPage, hasNextPage } = useAvatarPartListQuery({
    selectedJob,
    searchQuery,
    selectedSlot,
    orderType: AVATAR_PART_ORDER_TYPE.NAME,
  });

  const handleSelectItem = (id: string) => {
    if (selectedAvatarParts[selectedSlot] === id) {
      deleteSelectedAvatarPart(selectedSlot);
    } else {
      setSelectedAvatarParts({ [selectedSlot]: id.toString() });
    }
  };

  return (
    <ScrollArea className="h-[300px] pr-4" id="scroll-area">
      <InfiniteScroll
        dataLength={
          data?.pages.reduce((acc, page) => acc + page.items.length, 0) || 0
        }
        next={fetchNextPage}
        hasMore={hasNextPage}
        loader={<LoadingSpinner />}
        endMessage={
          <div className="py-8 text-center text-muted-foreground">
            더 이상 표시할 항목이 없습니다
          </div>
        }
        scrollableTarget="scroll-area"
      >
        {data?.pages.map((page) =>
          page.items.map((item) => {
            return (
              <div
                key={item.id}
                className={`flex items-center gap-3 p-2 rounded-md cursor-pointer ${
                  selectedAvatarParts[selectedSlot] === item.id
                    ? "bg-secondary"
                    : "bg-background"
                }`}
                onClick={() => handleSelectItem(item.id)}
              >
                <div className="relative h-8 w-8 overflow-hidden flex-shrink-0">
                  <AvatarIcon
                    itemId={item.id}
                    slot={selectedSlot as SLOT}
                    alt={item.name}
                    className="object-cover"
                  />
                </div>
                <span className="text-sm flex-1">{item.name}</span>
              </div>
            );
          })
        )}
      </InfiniteScroll>
    </ScrollArea>
  );
}
