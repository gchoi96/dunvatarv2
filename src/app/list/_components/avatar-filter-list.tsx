// import { ScrollArea } from "@/app/_components/ui/scroll-area";
import useAvatarPartListQuery from "../_hooks/use-avatar-part-list-query";
import InfiniteScroll from "react-infinite-scroll-component";
import LoadingSpinner from "@/app/_components/loading-spinner";
import Image from "next/image";
import { useAvatarFilterStore } from "@/stores/list-store";
import { ScrollArea } from "@/app/_components/ui/scroll-area";
import ImageWithFallback from "@/app/_components/ui/image-with-fallback";

export default function AvatarFilterList() {
  const { data, fetchNextPage, hasNextPage } = useAvatarPartListQuery();
  const selectedAvatarParts = useAvatarFilterStore(
    (state) => state.selectedAvatarParts
  );
  const setSelectedAvatarParts = useAvatarFilterStore(
    (state) => state.setSelectedAvatarParts
  );
  const deleteSelectedAvatarPart = useAvatarFilterStore(
    (state) => state.deleteSelectedAvatarPart
  );
  const selectedSlot = useAvatarFilterStore((state) => state.selectedSlot);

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
                  <ImageWithFallback
                    src={`https://img-api.neople.co.kr/df/items/${item.id}`}
                    alt={item.name}
                    fallbackSrc={`/clone/${selectedSlot}.png`}
                    width={32}
                    height={32}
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
