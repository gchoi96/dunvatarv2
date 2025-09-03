"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Bell } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/app/_components/ui/card";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/app/_components/ui/collapsible";
import { Button } from "@/app/_components/ui/button";
import { formatDate } from "@/lib/utils";
import { QUERY_KEYS } from "@/lib/constants";
import { useQuery } from "@tanstack/react-query";
import { getNoticeList } from "@/lib/api";

export function NoticeSection() {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const { data } = useQuery({
    queryKey: [QUERY_KEYS.NOTICE_LIST],
    queryFn: async () => {
      const response = await getNoticeList();
      return response;
    },
  });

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
            {data?.items.map((notice) => (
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
                        {formatDate(notice.createdAt)}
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
                    {notice.content.split("\\n").map((line, idx) => (
                      <p key={`${notice.id}_${idx}`}>{line}</p>
                    ))}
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
