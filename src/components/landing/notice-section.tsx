"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

const notices = [
  {
    id: 2,
    title: "1:1 문의 이용 관련 공지사항",
    date: "2024-01-10",
    content:
      "1:1 문의 서비스 이용 시 다음 사항을 참고해 주세요.\n\n• 답변 시간: 평일 오전 9시 ~ 오후 6시\n• 주말 및 공휴일은 답변이 지연될 수 있습니다.\n• 스크린샷이나 상세한 설명을 함께 보내주시면 더 빠른 해결이 가능합니다.\n\n감사합니다.",
    isImportant: false,
  },
  {
    id: 3,
    title: "03-26 세트룩셋 적용 기준",
    date: "2024-03-26",
    content:
      "세트룩셋 적용 기준이 업데이트되었습니다.\n\n• 동일한 시리즈의 아이템 3개 이상 착용 시 세트 효과 적용\n• 세트 효과는 아이템 상세 정보에서 확인 가능\n• 기존 저장된 룩에도 자동으로 적용됩니다.\n\n자세한 내용은 가이드를 참고해 주세요.",
    isImportant: false,
  },
  {
    id: 4,
    title: "06월 16일 업데이트 안내",
    date: "2024-06-16",
    content:
      "6월 16일 업데이트 내용을 안내드립니다.\n\n• 새로운 아바타 아이템 50종 추가\n• 염색 시스템 개선\n• 검색 기능 향상\n• 버그 수정 및 성능 개선\n\n업데이트는 오전 10시부터 12시까지 진행됩니다.",
    isImportant: false,
  },
  {
    id: 5,
    title: "6월 6일 안내사항",
    date: "2024-06-06",
    content:
      "서비스 이용 관련 안내사항입니다.\n\n• 아바타 저장 개수 제한: 개인당 최대 100개\n• 이미지 업로드 용량 제한: 5MB\n• 부적절한 콘텐츠 신고 기능 추가\n\n건전한 서비스 이용을 위해 협조 부탁드립니다.",
    isImportant: false,
  },
];

export function NoticeSection() {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (id: number) => {
    setOpenItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section className="w-full py-8">
      <div className="container px-4 md:px-6">
        <Card className="w-full">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-primary" />
              공지사항 / 업데이트
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {notices.map((notice) => (
              <Collapsible key={notice.id} open={openItems.includes(notice.id)}>
                <CollapsibleTrigger asChild>
                  <Button
                    variant="ghost"
                    className="w-full justify-between p-4 h-auto text-left hover:bg-muted/50"
                    onClick={() => toggleItem(notice.id)}
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{notice.title}</span>
                      <span className="hidden md:block text-sm text-muted-foreground ml-2">
                        {notice.date}
                      </span>
                    </div>
                    {openItems.includes(notice.id) ? (
                      <ChevronUp className="h-4 w-4 text-muted-foreground" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-muted-foreground" />
                    )}
                  </Button>
                </CollapsibleTrigger>
                <CollapsibleContent className="px-4 pb-4">
                  <div className="rounded-lg bg-muted/30 p-4 text-sm leading-relaxed whitespace-pre-line">
                    {notice.content}
                  </div>
                </CollapsibleContent>
              </Collapsible>
            ))}
          </CardContent>
        </Card>{" "}
      </div>
    </section>
  );
}
