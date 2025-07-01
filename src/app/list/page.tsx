"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Filter } from "lucide-react";
import { AvatarFilterModal } from "@/components/avatar-filter-modal";
import LoadingSpinner from "@/components/loading-spinner";
import LookCard from "@/components/list/look-card";

const characterClasses = [
  { value: "all", label: "전체" },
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

export default function ListPage() {
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [sortBy, setSortBy] = useState("latest");
  const [selectedClass, setSelectedClass] = useState("all");
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const observer = useRef<IntersectionObserver | null>(null);
  const lastItemRef = useRef<HTMLDivElement | null>(null);

  // 무한 스크롤 구현
  useEffect(() => {
    if (loading) return;

    if (observer.current) observer.current.disconnect();

    observer.current = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && hasMore) {
        // loadMoreItems();
      }
    });

    if (lastItemRef.current) {
      observer.current.observe(lastItemRef.current);
    }

    return () => {
      if (observer.current) {
        observer.current.disconnect();
      }
    };
  }, [loading, hasMore]);

  const handleApplyFilter = (selectedItems: string[]) => {
    setSelectedFilters(selectedItems);
    console.log("Applied filters:", selectedItems);
  };

  return (
    <div className="space-y-4 py-4">
      <div className="sticky top-16 z-10 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 py-4">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <h1 className="hidden md:block text-2xl font-bold">룩 목록</h1>
          <div className="flex items-center gap-2">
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
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[120px] rounded-full">
                <SelectValue placeholder="정렬" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="latest">최신순</SelectItem>
                <SelectItem value="popular">인기순</SelectItem>
                <SelectItem value="views">조회순</SelectItem>
              </SelectContent>
            </Select>
            <Button
              variant="outline"
              size="icon"
              className="rounded-full"
              onClick={() => setIsFilterModalOpen(true)}
            >
              <Filter className="h-4 w-4" />
              <span className="sr-only">필터</span>
            </Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {new Array(20).fill(0).map((item, idx) => {
          return (
            <LookCard
              key={`${item.id} ${idx}`}
              data={{
                id: "c3b4aa8f-50a7-4fec-aa35-67d92cae2868",
                likeCount: 0,
                viewCount: 0,
                createdAt: "2025-06-27T07:02:29.940Z",
                liked: true,
                title: "test",
              }}
            />
          );
        })}
      </div>
      {loading && <LoadingSpinner />}
      {!hasMore && !loading && (
        <div className="py-8 text-center text-muted-foreground">
          더 이상 표시할 항목이 없습니다
        </div>
      )}
      <AvatarFilterModal
        open={isFilterModalOpen}
        onOpenChange={setIsFilterModalOpen}
        onApplyFilter={handleApplyFilter}
      />
    </div>
  );
}
