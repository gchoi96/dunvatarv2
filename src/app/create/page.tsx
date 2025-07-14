"use client";
import JobSelector from "./_components/JobSelector";
import ToolBar from "./_components/ToolBar";
import LookPreview from "./_components/LookPreview";
import SelectedAvatarSection from "./_components/SelectedAvatarSection";
import { AvatarSelectSideBar } from "./_components/AvatarSelectSideBar";

import useTemplateData from "../detail/[id]/_hooks/useTemplateDate";

export default function CreatePage() {
  useTemplateData();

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
