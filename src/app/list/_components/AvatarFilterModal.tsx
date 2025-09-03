"use client";

import { Button } from "@/app/_components/ui/button";
import { useListStore } from "@/stores/listStore";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/app/_components/ui/dialog";
import SlotSelector from "@/app/list/_components/SlotSelector";
import AvatarFilterSearch from "@/app/list/_components/AvatarFilterSearch";
import AvatarFilterList from "@/app/list/_components/AvatarFilterList";

export default function AvatarFilterModal() {
  const [isFilterModalOpen, setIsFilterModalOpen, clearSelectedAvatarParts] =
    useListStore((state) => [
      state.isFilterModalOpen,
      state.setIsFilterModalOpen,
      state.clearSelectedAvatarParts,
    ]);

  const handleReset = () => {
    clearSelectedAvatarParts();
  };

  const handleOpenChange = (open: boolean) => {
    setIsFilterModalOpen(open);
  };
  const handleClose = () => {
    setIsFilterModalOpen(false);
  };

  return (
    <Dialog open={isFilterModalOpen} onOpenChange={handleOpenChange}>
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
            <Button
              className="cursor-pointer"
              variant={"secondary"}
              onClick={handleClose}
            >
              닫기
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
