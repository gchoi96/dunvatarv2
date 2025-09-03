import { ScrollArea } from "@/app/_components/ui/scroll-area";
import InfiniteScroll from "react-infinite-scroll-component";
import LoadingSpinner from "@/app/_components/LoadingSpinner";
import { useCreateStore } from "@/stores";
import { cn } from "@/lib/utils";

import AvatarIcon from "@/app/_components/AvatarIcon";
import { SLOT } from "@/lib/enum";
import { useAvatarPartListQuery } from "@/app/list/hooks/useAvatarPartListQuery";
import { AvatarPart } from "@/types/AvatarPart";

export default function AvatarPartList() {
  const selectedJob = useCreateStore((state) => state.selectedJob);
  const searchQuery = useCreateStore((state) => state.searchQuery);
  const selectedSlot = useCreateStore((state) => state.selectedSlot);

  const setSelectedAvatarPart = useCreateStore(
    (state) => state.setSelectedAvatarPart
  );

  const selectedAvatarParts = useCreateStore(
    (state) => state.selectedAvatarParts
  );

  const orderType = useCreateStore((state) => state.orderType);

  const { data, fetchNextPage, hasNextPage } = useAvatarPartListQuery({
    selectedJob,
    searchQuery,
    selectedSlot,
    orderType,
  });

  const handleSelectItem = (item: AvatarPart) => () => {
    setSelectedAvatarPart(selectedSlot, {
      slot: selectedSlot,
      avatarPart: item,
      dyeColor: null,
    });
  };

  return (
    <ScrollArea className="flex-1 p-4 overflow-y-auto" id="scroll-area">
      <InfiniteScroll
        dataLength={
          data?.pages.reduce((acc, page) => acc + page.items.length, 0) || 0
        }
        next={fetchNextPage}
        hasMore={hasNextPage}
        loader={<LoadingSpinner />}
        scrollableTarget="scroll-area"
        className="space-y-1 max-w-full"
      >
        {data?.pages.map((page) =>
          page.items.map((item) => (
            <div
              key={item.id}
              className={cn(
                "flex items-center gap-3 p-2 rounded-lg cursor-pointer hover:bg-secondary transition-colors w-full",
                selectedAvatarParts[selectedSlot]?.avatarPart.id === item.id &&
                  "bg-secondary"
              )}
              onClick={handleSelectItem(item)}
            >
              <div className="relative h-10 w-10 overflow-hidden rounded-md bg-muted flex-shrink-0">
                <AvatarIcon
                  itemId={item.id}
                  alt={item.name}
                  slot={selectedSlot as SLOT}
                  className="object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{item.name}</p>
                <p className="text-xs text-muted-foreground">
                  {item.averagePrice || item.latestPrice
                    ? `${Math.min(
                        item.averagePrice || Number.MAX_SAFE_INTEGER,
                        item.latestPrice || Number.MAX_SAFE_INTEGER
                      ).toLocaleString()} 골드`
                    : "가격 정보 없음"}
                </p>
              </div>
            </div>
          ))
        )}
      </InfiniteScroll>
    </ScrollArea>
  );
}
