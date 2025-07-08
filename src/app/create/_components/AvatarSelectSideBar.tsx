"use client";

import { cn } from "@/lib/utils";
import { Sheet, SheetContent, SheetTitle } from "@/app/_components/ui/sheet";
import { useCreateStore } from "@/stores";
import ItemSelectionSidebarToolBar from "./AvatarSelectToolBar";
import ItemSelectionSidebarList from "./AvatarPartList";

export function AvatarSelectSideBar() {
  const isSidebarOpen = useCreateStore((state) => state.isSidebarOpen);
  const setIsSidebarOpen = useCreateStore((state) => state.setIsSidebarOpen);

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-background">
      <ItemSelectionSidebarToolBar />
      <ItemSelectionSidebarList />
    </div>
  );

  if (typeof window !== "undefined" && window.innerWidth <= 768) {
    return (
      <Sheet open={isSidebarOpen} onOpenChange={setIsSidebarOpen}>
        <SheetContent side="bottom" className="h-[80vh]">
          <SheetTitle className="sr-only">아바타 선택</SheetTitle>
          <SidebarContent />
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <div
      className={cn(
        "fixed right-0 top-16 h-[calc(100vh-4rem)] w-80 bg-background border-l shadow-lg transform transition-transform duration-300 z-40",
        isSidebarOpen ? "translate-x-0" : "translate-x-full"
      )}
    >
      <SidebarContent />
    </div>
  );
}
