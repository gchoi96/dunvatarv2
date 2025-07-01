"use client";

import { useState } from "react";
import Image from "next/image";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { ScrollArea } from "./ui/scroll-area";
import { Sheet, SheetContent } from "./ui/sheet";

interface ItemSelectionSidebarProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  items: any[];
  selectedItems: Record<string, string | null>;
  onSelectItem: (categoryId: string, itemId: string) => void;
  isMobile?: boolean;
}

const itemCategories = [
  { id: "head", name: "모자" },
  { id: "face", name: "머리" },
  { id: "top", name: "얼굴" },
  { id: "bottom", name: "상의" },
  { id: "shoes", name: "하의" },
  { id: "weapon", name: "신발" },
  { id: "special", name: "특가상품" },
  { id: "hair", name: "머리" },
  { id: "skin", name: "스킨" },
  { id: "misc", name: "무기" },
];

export function ItemSelectionSidebar({
  isOpen,
  onOpenChange,
  activeCategory,
  onCategoryChange,
  items,
  selectedItems,
  onSelectItem,
  isMobile = false,
}: ItemSelectionSidebarProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-background">
      <div className="flex items-center justify-between p-4 border-b">
        <h2 className="text-lg font-semibold">아바타 선택</h2>
        <Button variant="ghost" size="icon" onClick={() => onOpenChange(false)}>
          <X className="h-4 w-4" />
        </Button>
      </div>

      <div className="flex flex-wrap gap-1 p-4 border-b">
        {itemCategories.map((category) => (
          <Button
            key={category.id}
            variant={activeCategory === category.id ? "default" : "outline"}
            size="sm"
            className="text-xs"
            onClick={() => onCategoryChange(category.id)}
          >
            {category.name}
          </Button>
        ))}
      </div>

      <div className="p-4 border-b">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="아이템 이름으로 검색"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
          <Button
            variant="ghost"
            size="sm"
            className="absolute right-1 top-1/2 -translate-y-1/2 h-6 px-2"
            onClick={() => setSearchQuery("")}
          >
            필터
          </Button>
        </div>
      </div>

      <ScrollArea className="flex-1 p-4">
        <div className="space-y-2">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className={cn(
                "flex items-center gap-3 p-2 rounded-lg cursor-pointer hover:bg-secondary transition-colors",
                selectedItems[activeCategory] === item.id && "bg-secondary"
              )}
              onClick={() => onSelectItem(activeCategory, item.id)}
            >
              <div className="relative h-10 w-10 overflow-hidden rounded-md bg-muted flex-shrink-0">
                <Image
                  src={item.imageUrl || "/placeholder.svg"}
                  alt={item.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{item.name}</p>
                <p className="text-xs text-muted-foreground">정보 없음</p>
              </div>
            </div>
          ))}
          {filteredItems.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              검색 결과가 없습니다
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );

  if (isMobile) {
    return (
      <Sheet open={isOpen} onOpenChange={onOpenChange}>
        <SheetContent side="bottom" className="h-[80vh]">
          <SidebarContent />
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <div
      className={cn(
        "fixed right-0 top-16 h-[calc(100vh-4rem)] w-80 bg-background border-l shadow-lg transform transition-transform duration-300 z-40",
        isOpen ? "translate-x-0" : "translate-x-full"
      )}
    >
      <SidebarContent />
    </div>
  );
}
