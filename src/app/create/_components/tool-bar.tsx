"use client";
import { Button } from "@/app/_components/ui/button";
import { Download, RotateCcw, Save, Share2 } from "lucide-react";

export default function ToolBar() {
  return (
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
      <Button className="rounded-full">
        <Save className="mr-2 h-4 w-4" />
        저장하기
      </Button>
    </div>
  );
}
