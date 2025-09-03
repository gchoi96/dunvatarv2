"use client";
import JobSelector from "@/app/create/_components/JobSelector";
import ToolBar from "@/app/create/_components/ToolBar";
import LookPreview from "@/app/create/_components/LookPreview";
import SelectedAvatarSection from "@/app/create/_components/SelectedAvatarSection";
import { AvatarSelectSideBar } from "@/app/create/_components/AvatarSelectSideBar";

import { useEffect } from "react";

import useTemplateData from "@/app/create/_hooks/useTemplateData";
import { useCreateStore } from "@/stores/createStore";

export default function CreatePage() {
  useTemplateData();

  const setSelectedAvatarParts = useCreateStore(
    (state) => state.setSelectedAvatarParts
  );

  useEffect(() => {
    return () => {
      setSelectedAvatarParts({});
    };
  }, [setSelectedAvatarParts]);

  return (
    <div className="space-y-6 py-4">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold">룩 시뮬레이션</h1>
          <JobSelector />
        </div>
        <ToolBar />
      </div>
      <div className="grid gap-6 lg:grid-cols-[1fr_400px]">
        <LookPreview />
        <SelectedAvatarSection />
      </div>
      <AvatarSelectSideBar />
    </div>
  );
}
