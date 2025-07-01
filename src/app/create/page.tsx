"use client";

import { useState } from "react";
import Image from "next/image";

import {
  Save,
  Share2,
  RotateCcw,
  Download,
  Palette,
  Plus,
  X,
} from "lucide-react";
import { ItemSelectionSidebar } from "@/app/_components/item-selection-sidebar";
import { ColorPalette } from "@/app/_components/color-palette";
import { AnimationControls } from "@/app/_components/animation-control";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../_components/ui/select";
import { Button } from "../_components/ui/button";

// 더미 데이터
const itemCategories = [
  { id: "head", name: "모자" },
  { id: "face", name: "얼굴" },
  { id: "top", name: "상의" },
  { id: "bottom", name: "하의" },
  { id: "shoes", name: "신발" },
  { id: "weapon", name: "무기" },
];

const characterClasses = [
  { value: "all", label: "직업 선택" },
  { value: "남거너사", label: "남거너사" },
  { value: "여거너사", label: "여거너사" },
  { value: "남격투가", label: "남격투가" },
  { value: "여격투가", label: "여격투가" },
  { value: "남거너", label: "남거너" },
  { value: "여거너", label: "여거너" },
  { value: "남법사", label: "남법사" },
  { value: "여법사", label: "여법사" },
  { value: "남프리스트", label: "남프리스트" },
  { value: "여프리스트", label: "여프리스트" },
  { value: "도적", label: "도적" },
  { value: "나이트", label: "나이트" },
  { value: "마창사", label: "마창사" },
  { value: "총검사", label: "총검사" },
  { value: "아처", label: "아처" },
];

const itemsData = {
  head: [
    {
      id: "h1",
      name: "그레이트 헬름",
      rarity: "레어",
      imageUrl: "/placeholder.svg",
    },
    {
      id: "h2",
      name: "마법사의 모자",
      rarity: "에픽",
      imageUrl: "/placeholder.svg",
    },
    {
      id: "h3",
      name: "닌자 두건",
      rarity: "레어",
      imageUrl: "/placeholder.svg",
    },
  ],
  face: [
    {
      id: "f1",
      name: "전사의 안대",
      rarity: "레어",
      imageUrl: "/placeholder.svg",
    },
    {
      id: "f2",
      name: "마법 안경",
      rarity: "유니크",
      imageUrl: "/placeholder.svg",
    },
    {
      id: "f3",
      name: "암살자의 마스크",
      rarity: "에픽",
      imageUrl: "/placeholder.svg",
    },
  ],
  top: [
    {
      id: "t1",
      name: "용기사의 갑옷",
      rarity: "에픽",
      imageUrl: "/placeholder.svg",
    },
    {
      id: "t2",
      name: "마법 로브",
      rarity: "레어",
      imageUrl: "/placeholder.svg",
    },
    {
      id: "t3",
      name: "그림자 상의",
      rarity: "유니크",
      imageUrl: "/placeholder.svg",
    },
  ],
  bottom: [
    {
      id: "b1",
      name: "강철 레그아머",
      rarity: "레어",
      imageUrl: "/placeholder.svg",
    },
    {
      id: "b2",
      name: "마법사의 바지",
      rarity: "레어",
      imageUrl: "/placeholder.svg",
    },
    {
      id: "b3",
      name: "닌자 하의",
      rarity: "에픽",
      imageUrl: "/placeholder.svg",
    },
  ],
  shoes: [
    {
      id: "s1",
      name: "전투 부츠",
      rarity: "레어",
      imageUrl: "/placeholder.svg",
    },
    {
      id: "s2",
      name: "마법 샌들",
      rarity: "유니크",
      imageUrl: "/placeholder.svg",
    },
    {
      id: "s3",
      name: "그림자 신발",
      rarity: "레어",
      imageUrl: "/placeholder.svg",
    },
  ],
  weapon: [
    {
      id: "w1",
      name: "그레이트소드",
      rarity: "유니크",
      imageUrl: "/placeholder.svg",
    },
    {
      id: "w2",
      name: "마법 지팡이",
      rarity: "레전더리",
      imageUrl: "/placeholder.svg",
    },
    { id: "w3", name: "쌍검", rarity: "에픽", imageUrl: "/placeholder.svg" },
  ],
};

export default function CreatePage() {
  const [selectedItems, setSelectedItems] = useState<
    Record<string, string | null>
  >({
    head: null,
    face: null,
    top: null,
    bottom: null,
    shoes: null,
    weapon: null,
  });
  const [itemColors, setItemColors] = useState<Record<string, string>>({});
  const [isSaveModalOpen, setIsSaveModalOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("head");
  const [showColorPalette, setShowColorPalette] = useState<string | null>(null);
  const [selectedClass, setSelectedClass] = useState("all");

  const handleSelectItem = (categoryId: string, itemId: string) => {
    setSelectedItems((prev) => ({
      ...prev,
      [categoryId]: prev[categoryId] === itemId ? null : itemId,
    }));
  };

  const getSelectedItem = (categoryId: string) => {
    const itemId = selectedItems[categoryId];
    if (!itemId) return null;
    return itemsData[categoryId as keyof typeof itemsData].find(
      (item) => item.id === itemId
    );
  };

  const handleSave = (formData: LookFormData) => {
    console.log("Saving look with data:", formData);
    // 실제로는 여기서 저장 로직 구현
  };

  const handleColorSelect = (itemKey: string, color: string) => {
    setItemColors((prev) => ({
      ...prev,
      [itemKey]: color,
    }));
    setShowColorPalette(null);
  };

  const getCurrentItems = () => {
    return itemsData[activeCategory as keyof typeof itemsData] || [];
  };

  return (
    <div className="space-y-6 py-4">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold">아바타 룩 시뮬레이션</h1>
          <Select value={selectedClass} onValueChange={setSelectedClass}>
            <SelectTrigger className="w-[140px] rounded-full">
              <SelectValue placeholder="직업 선택" />
            </SelectTrigger>
            <SelectContent>
              {characterClasses.map((characterClass) => (
                <SelectItem
                  key={characterClass.value}
                  value={characterClass.value}
                >
                  {characterClass.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            size="sm"
            className="rounded-full bg-transparent"
          >
            <RotateCcw className="mr-2 h-4 w-4" />
            초기화
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="rounded-full bg-transparent"
          >
            <Download className="mr-2 h-4 w-4" />
            이미지 저장
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="rounded-full bg-transparent"
          >
            <Share2 className="mr-2 h-4 w-4" />
            공유하기
          </Button>
          <Button
            className="rounded-full"
            onClick={() => setIsSaveModalOpen(true)}
          >
            <Save className="mr-2 h-4 w-4" />
            저장하기
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_350px]">
        <div className="twitter-card space-y-6">
          {/* 아바타 미리보기 */}
          <div className="relative overflow-hidden rounded-xl border bg-muted/30">
            <div className="flex aspect-[4/3] items-center justify-center">
              <Image
                src="https://storage.googleapis.com/dfscouter-avatar/thumbnail/02129c1b-f91e-4faf-9924-ee02459cc7e3.png"
                alt="아바타 미리보기"
                fill
                className="object-contain"
              />
              <span className="sr-only">아바타 미리보기</span>
            </div>
          </div>

          {/* 애니메이션 컨트롤 */}
          <div className="rounded-xl border bg-card p-4">
            <AnimationControls />
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-xl border bg-card p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">장착 아이템</h3>
              <Button
                variant="outline"
                size="sm"
                className="rounded-full bg-transparent"
                onClick={() => setIsSidebarOpen(true)}
              >
                <Plus className="mr-2 h-4 w-4" />
                아이템 선택
              </Button>
            </div>
            <div className="space-y-4">
              {itemCategories.map((category) => {
                const selectedItem = getSelectedItem(category.id);
                const itemKey = `${category.id}_${selectedItem?.id}`;
                const currentColor = itemColors[itemKey];

                return (
                  <div key={category.id}>
                    <div className="text-sm font-medium text-muted-foreground mb-2">
                      {category.name}
                    </div>
                    {selectedItem ? (
                      <div className="space-y-3">
                        {/* Detail 페이지 스타일의 아이템 카드 */}
                        <div className="flex items-center gap-3 rounded-xl border p-3 bg-card">
                          <div className="relative h-16 w-16 overflow-hidden rounded-md bg-muted flex-shrink-0">
                            <Image
                              src={selectedItem.imageUrl || "/placeholder.svg"}
                              alt={selectedItem.name}
                              fill
                              className="object-cover"
                              style={{
                                filter:
                                  currentColor && currentColor !== "transparent"
                                    ? `hue-rotate(${Math.random() * 360}deg) saturate(1.2)`
                                    : "none",
                              }}
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-sm">
                              {selectedItem.name}
                            </p>
                            <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                              <span>{category.name}</span>
                              <span>•</span>
                              <span className="text-primary">
                                {selectedItem.rarity}
                              </span>
                            </div>
                            <div className="flex items-center gap-3 mt-2">
                              <div className="text-xs text-muted-foreground">
                                <span className="font-medium text-foreground">
                                  100,000,000
                                </span>{" "}
                                골드
                              </div>
                              {currentColor && (
                                <div className="flex items-center gap-1">
                                  <Image
                                    src="/dye-icon.png"
                                    alt="염색됨"
                                    width={12}
                                    height={12}
                                    className="opacity-70"
                                  />
                                  <span className="text-xs text-muted-foreground">
                                    염색됨
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 rounded-full flex-shrink-0"
                            onClick={() =>
                              handleSelectItem(category.id, selectedItem.id)
                            }
                          >
                            <X className="h-4 w-4" />
                            <span className="sr-only">제거</span>
                          </Button>
                        </div>

                        {/* 염색 기능 */}
                        <div className="space-y-2 pl-3">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium">염색</span>
                            <Button
                              variant="outline"
                              size="sm"
                              className="rounded-full h-8 bg-transparent"
                              onClick={() =>
                                setShowColorPalette(
                                  showColorPalette === itemKey ? null : itemKey
                                )
                              }
                            >
                              <Palette className="mr-2 h-3 w-3" />
                              색상 선택
                            </Button>
                          </div>

                          {currentColor && (
                            <div className="flex items-center gap-2 text-sm">
                              <span>현재 색상:</span>
                              <div
                                className="w-4 h-4 rounded border"
                                style={{
                                  backgroundColor:
                                    currentColor === "transparent"
                                      ? "#f0f0f0"
                                      : currentColor,
                                }}
                              />
                              <span className="text-muted-foreground">
                                {currentColor === "transparent"
                                  ? "기본색"
                                  : currentColor}
                              </span>
                            </div>
                          )}

                          {showColorPalette === itemKey && (
                            <div className="p-3 border rounded-lg bg-muted/30">
                              <ColorPalette
                                onColorSelect={(color) =>
                                  handleColorSelect(itemKey, color)
                                }
                                selectedColor={currentColor}
                              />
                            </div>
                          )}
                        </div>
                      </div>
                    ) : (
                      <div className="rounded-xl border border-dashed p-4 text-center text-sm text-muted-foreground">
                        선택된 {category.name} 아이템이 없습니다
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* 아이템 선택 사이드바 */}
      <ItemSelectionSidebar
        isOpen={isSidebarOpen}
        onOpenChange={setIsSidebarOpen}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        items={getCurrentItems()}
        selectedItems={selectedItems}
        onSelectItem={handleSelectItem}
      />
    </div>
  );
}
