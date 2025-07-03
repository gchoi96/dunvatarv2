"use client";

import { useAvatarFilterStore, useListStore } from "@/stores/list-store";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/app/_components/ui/dialog";

import { Button } from "@/app/_components/ui/button";
import SlotSelector from "./slot-selector";
import AvatarFilterSearch from "./avatar-filter-search";
import AvatarFilterList from "./avatar-filter-list";

export default function AvatarFilterModal() {
  const { setIsFilterModalOpen: onOpenChange, isFilterModalOpen: open } =
    useListStore((state) => state);

  const { clearSelectedAvatarParts } = useAvatarFilterStore();

  const handleReset = () => {
    clearSelectedAvatarParts();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center text-xl">아바타 필터</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-4">
          <SlotSelector />
          <AvatarFilterSearch />
          <AvatarFilterList />
          <div className="flex justify-between">
            <Button
              className="cursor-pointer"
              variant={"destructive"}
              onClick={handleReset}
            >
              초기화
            </Button>
            <DialogClose>
              <Button
                className="cursor-pointer"
                variant={"secondary"}
                onClick={() => onOpenChange(false)}
                asChild
              >
                닫기
              </Button>
            </DialogClose>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
