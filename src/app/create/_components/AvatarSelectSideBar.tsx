"use client";

import { cn } from "@/lib/utils";
import { Sheet, SheetContent, SheetTitle } from "@/app/_components/ui/sheet";
import AvatarSelectToolBar from "@/app/create/_components/AvatarSelectToolBar";
import AvatarPartList from "@/app/create/_components/AvatarPartList";
import useMobile from "@/hooks/useMobile";
import { useCreateStore } from "@/stores/createStore";
import { Button } from "@/app/_components/ui/button";
import { X } from "lucide-react";
import AvatarSelectPreview from "./AvatarSelectPreview";

function SidebarContent({ isMobile = false }: { isMobile?: boolean }) {
  return (
    <div className="flex flex-col flex-1 h-full bg-background">
      {isMobile && <AvatarSelectPreview />}
      <AvatarSelectToolBar isMobile={isMobile} />
      <AvatarPartList />
    </div>
  );
}

export function AvatarSelectSideBar() {
  const { isSidebarOpen, setIsSidebarOpen } = useCreateStore((state) => ({
    isSidebarOpen: state.isSidebarOpen,
    setIsSidebarOpen: state.setIsSidebarOpen,
  }));

  const isMobile = useMobile();

  return (
    <Sheet open={isSidebarOpen} onOpenChange={setIsSidebarOpen}>
      <SheetTitle className="sr-only">아바타 선택</SheetTitle>
      <SheetContent
        side={isMobile ? "bottom" : "right"}
        className={cn("gap-0", isMobile ? "h-[90vh]" : "h-[100dvh]")}
      >
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-semibold">아바타 선택</h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsSidebarOpen(false)}
            className="hidden md:block"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
        <SidebarContent isMobile={isMobile} />
      </SheetContent>
    </Sheet>
  );
}
