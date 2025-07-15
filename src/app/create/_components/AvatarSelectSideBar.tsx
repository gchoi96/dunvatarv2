"use client";

import { cn } from "@/lib/utils";
import { Sheet, SheetContent, SheetTitle } from "@/app/_components/ui/sheet";
import { useCreateStore } from "@/stores";
import ItemSelectionSidebarToolBar from "@/app/create/_components/AvatarSelectToolBar";
import ItemSelectionSidebarList from "@/app/create/_components/AvatarPartList";
import useMobile from "@/hooks/useMobile";

export function AvatarSelectSideBar() {
  const isSidebarOpen = useCreateStore((state) => state.isSidebarOpen);
  const setIsSidebarOpen = useCreateStore((state) => state.setIsSidebarOpen);
  const isMobile = useMobile();

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-background">
      <ItemSelectionSidebarToolBar />
      <ItemSelectionSidebarList />
    </div>
  );

  return (
    <Sheet open={isSidebarOpen} onOpenChange={setIsSidebarOpen}>
      <SheetContent
        side={isMobile ? "bottom" : "right"}
        className={cn("h-[80vh]", isMobile ? "h-[80vh]" : "h-[100dvh]")}
      >
        <SidebarContent />
        <SheetTitle className="sr-only">아바타 선택</SheetTitle>
      </SheetContent>
    </Sheet>
  );
}
