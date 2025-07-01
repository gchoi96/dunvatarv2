"use client";

import { useState } from "react";
import Image from "next/image";

import { useListStore } from "@/stores/list-store";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/app/_components/ui/dialog";
import { Tabs, TabsList, TabsTrigger } from "@/app/_components/ui/tabs";
import { Input } from "@/app/_components/ui/input";
import { ScrollArea } from "@/app/_components/ui/scroll-area";
import { Button } from "@/app/_components/ui/button";

// 더미 아바타 아이템 데이터
const avatarCategories = [
  {
    id: "hair",
    label: "머리",
    icon: "https://img-api.neople.co.kr/df/items/fc84a3a8752bdfbab7b93d21f69cf0d8",
  },
  {
    id: "cap",
    label: "모자",
    icon: "https://img-api.neople.co.kr/df/items/fc84a3a8752bdfbab7b93d21f69cf0d8",
  },
  {
    id: "face",
    label: "얼굴",
    icon: "https://img-api.neople.co.kr/df/items/fc84a3a8752bdfbab7b93d21f69cf0d8",
  },
  {
    id: "coat",
    label: "상의",
    icon: "https://img-api.neople.co.kr/df/items/fc84a3a8752bdfbab7b93d21f69cf0d8",
  },
  {
    id: "pants",
    label: "하의",
    icon: "https://img-api.neople.co.kr/df/items/fc84a3a8752bdfbab7b93d21f69cf0d8",
  },
  {
    id: "waist",
    label: "허리",
    icon: "https://img-api.neople.co.kr/df/items/fc84a3a8752bdfbab7b93d21f69cf0d8",
  },
  {
    id: "neck",
    label: "목가슴",
    icon: "https://img-api.neople.co.kr/df/items/fc84a3a8752bdfbab7b93d21f69cf0d8",
  },
  {
    id: "shoes",
    label: "신발",
    icon: "https://img-api.neople.co.kr/df/items/fc84a3a8752bdfbab7b93d21f69cf0d8",
  },
  {
    id: "weapon",
    label: "무기",
    icon: "https://img-api.neople.co.kr/df/items/fc84a3a8752bdfbab7b93d21f69cf0d8",
  },
  {
    id: "skin",
    label: "신발",
    icon: "https://img-api.neople.co.kr/df/items/fc84a3a8752bdfbab7b93d21f69cf0d8",
  },
];

const avatarItems = [
  {
    id: "1",
    name: "2022 NPC 드롭캐어 백령의 헤어[A타입]",
    image:
      "https://img-api.neople.co.kr/df/items/fc84a3a8752bdfbab7b93d21f69cf0d8",
    category: "hair",
  },
  {
    id: "2",
    name: "2022 NPC 드롭캐어 백령의 헤어[B타입]",
    image:
      "https://img-api.neople.co.kr/df/items/fc84a3a8752bdfbab7b93d21f69cf0d8",
    category: "hair",
  },
  {
    id: "3",
    name: "2022 NPC 드롭캐어 백령의 헤어[C타입]",
    image:
      "https://img-api.neople.co.kr/df/items/fc84a3a8752bdfbab7b93d21f69cf0d8",
    category: "hair",
  },
  {
    id: "4",
    name: "2022 NPC 드롭캐어 백령의 헤어[D타입]",
    image:
      "https://img-api.neople.co.kr/df/items/fc84a3a8752bdfbab7b93d21f69cf0d8",
    category: "hair",
  },
  {
    id: "5",
    name: "2023 로맨틱 아라드 올백헤어[A타입]",
    image:
      "https://img-api.neople.co.kr/df/items/fc84a3a8752bdfbab7b93d21f69cf0d8",
    category: "hair",
  },
  {
    id: "6",
    name: "2023 로맨틱 아라드 올백헤어[B타입]",
    image:
      "https://img-api.neople.co.kr/df/items/fc84a3a8752bdfbab7b93d21f69cf0d8",
    category: "hair",
  },
  {
    id: "7",
    name: "2023 로맨틱 아라드 올백헤어[C타입]",
    image:
      "https://img-api.neople.co.kr/df/items/fc84a3a8752bdfbab7b93d21f69cf0d8",
    category: "hair",
  },
  {
    id: "8",
    name: "2023 로맨틱 아라드 올백헤어[D타입]",
    image:
      "https://img-api.neople.co.kr/df/items/fc84a3a8752bdfbab7b93d21f69cf0d8",
    category: "hair",
  },
];

export default function AvatarFilterModal() {
  const [activeCategory, setActiveCategory] = useState("hair");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedItems, setSelectedItems] = useState<string[]>([]);

  const { setIsFilterModalOpen: onOpenChange, isFilterModalOpen: open } =
    useListStore((state) => state);

  const filteredItems = avatarItems
    .filter((item) => item.category === activeCategory)
    .filter((item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

  const handleSelectItem = (itemId: string) => {
    setSelectedItems((prev) =>
      prev.includes(itemId)
        ? prev.filter((id) => id !== itemId)
        : [...prev, itemId]
    );
  };

  const handleReset = () => {
    setSelectedItems([]);
    setSearchQuery("");
  };

  const handleApply = () => {
    // onApplyFilter(selectedItems);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center text-xl">아바타 필터</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-4">
          <Tabs value={activeCategory} onValueChange={setActiveCategory}>
            <TabsList className="grid grid-cols-9 h-auto">
              {avatarCategories.map((category) => (
                <TabsTrigger
                  key={category.id}
                  value={category.id}
                  className="p-2 data-[state=active]:border-2 data-[state=active]:border-primary"
                >
                  <div className="relative h-6 w-6 overflow-hidden rounded-sm">
                    <Image
                      src={category.icon || "/placeholder.svg"}
                      alt={category.label}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <span className="sr-only">{category.label}</span>
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          <div className="relative">
            <Input
              placeholder="아이템 이름으로 검색"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pr-16"
            />
            <Button
              variant="secondary"
              size="sm"
              className="absolute right-1 top-1/2 -translate-y-1/2"
              onClick={() => setSearchQuery("")}
            >
              삭제
            </Button>
          </div>

          <ScrollArea className="h-[300px] pr-4">
            <div className="space-y-2">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className={`flex items-center gap-3 p-2 rounded-md cursor-pointer ${
                    selectedItems.includes(item.id) ? "bg-secondary" : ""
                  }`}
                  onClick={() => handleSelectItem(item.id)}
                >
                  <div className="relative h-10 w-10 overflow-hidden rounded-sm flex-shrink-0">
                    <Image
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <span className="text-sm flex-1">{item.name}</span>
                </div>
              ))}
              {filteredItems.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  검색 결과가 없습니다
                </div>
              )}
            </div>
          </ScrollArea>

          <div className="flex justify-between">
            <Button variant="outline" onClick={handleReset}>
              초기화
            </Button>
            <Button onClick={handleApply}>담기</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
