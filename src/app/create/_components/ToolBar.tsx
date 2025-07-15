"use client";
import { Button } from "@/app/_components/ui/button";
import { useCreateStore } from "@/stores";
import { RotateCcw, Save } from "lucide-react";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import LoadingSpinner from "@/app/_components/LoadingSpinner";
import { Toaster, toast } from "sonner";
import { useCreateLook } from "@/hooks/api";

export default function ToolBar() {
  const setSelectedAvatarParts = useCreateStore(
    (state) => state.setSelectedAvatarParts
  );
  const selectedAvatarParts = useCreateStore(
    (state) => state.selectedAvatarParts
  );
  const selectedJob = useCreateStore((state) => state.selectedJob);

  const { mutate, data, isPending } = useCreateLook({
    selectedAvatarParts,
    selectedJob: selectedJob,
  });
  const router = useRouter();

  const handleReset = () => {
    setSelectedAvatarParts({});
  };

  const handleSave = () => {
    if (Object.keys(selectedAvatarParts).length === 0) {
      toast.error("아바타를 선택해주세요.");
      return;
    }
    mutate();
  };

  useEffect(() => {
    if (!data) return;
    router.push(`/detail/${data.lookId}`);
  }, [data, router]);

  return (
    <div className="flex items-center gap-2">
      {isPending && (
        <div className="absolute top-0 left-0 w-dvw h-dvh flex items-center justify-center z-50 bg-background/50">
          <LoadingSpinner />
        </div>
      )}
      <Toaster position="top-center" />
      <Button
        variant="outline"
        size="sm"
        className="rounded-full bg-transparent"
        onClick={handleReset}
      >
        <RotateCcw className="mr-2 h-4 w-4" />
        초기화
      </Button>
      <Button className="rounded-full" onClick={handleSave}>
        <Save className="mr-2 h-4 w-4" />
        저장하기
      </Button>
    </div>
  );
}
