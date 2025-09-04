"use client";

import { cn } from "@/lib/utils";
import { Sheet, SheetContent, SheetTitle } from "@/app/_components/ui/sheet";
import Image from "next/image";
import ItemSelectionSidebarToolBar from "@/app/create/_components/AvatarSelectToolBar";
import ItemSelectionSidebarList from "@/app/create/_components/AvatarPartList";
import useMobile from "@/hooks/useMobile";
import { useCreateStore } from "@/stores/createStore";
import { Button } from "@/app/_components/ui/button";
import { X } from "lucide-react";
import LoadingSpinner from "@/app/_components/LoadingSpinner";

export function AvatarSelectSideBar() {
  const [isSidebarOpen, setIsSidebarOpen, previewImage] = useCreateStore(
    (state) => [state.isSidebarOpen, state.setIsSidebarOpen, state.previewImage]
  );

  const isMobile = useMobile();

  const SidebarContent = ({ isMobile = false }) => (
    <div className="flex flex-col flex-1 h-full bg-background">
      {isMobile && (
        <div className="w-full h-[30vh] p-[5px]">
          <div className="twitter-card w-full h-full relative">
            {previewImage ? (
              <Image
                src={previewImage}
                alt={`createLookPreview`}
                fill
                sizes="(max-width: 768px) 100%, (max-width: 1200px) 100%, 100%"
                className="object-contain"
              />
            ) : (
              <LoadingSpinner className="w-full h-full" />
            )}
          </div>
        </div>
      )}
      <ItemSelectionSidebarToolBar isMobile={isMobile} />
      <ItemSelectionSidebarList />
    </div>
  );
  const handleCloseSidebar = () => {
    setIsSidebarOpen(false);
  };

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
            onClick={handleCloseSidebar}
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
