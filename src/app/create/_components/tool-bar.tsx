"use client";
import { Button } from "@/app/_components/ui/button";
import { RotateCcw, Save } from "lucide-react";

export default function ToolBar() {
  return (
    <div className="flex items-center gap-2">
      <Button
        variant="outline"
        size="sm"
        className="rounded-full bg-transparent"
      >
        <RotateCcw className="mr-2 h-4 w-4" />
        초기화
      </Button>
      <Button className="rounded-full">
        <Save className="mr-2 h-4 w-4" />
        저장하기
      </Button>
    </div>
  );
}
