"use client";
import JobSelector from "./_components/job-selector";
import ToolBar from "./_components/tool-bar";
import LookPreview from "./_components/look-preview";
import SelectedAvatarParts from "./_components/selected-avatar-parts";
import { ItemSelectionSidebar } from "./_components/item-selection-sidebar";

export default function CreatePage() {
  return (
    <div className="space-y-6 py-4">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold">룩 시뮬레이션</h1>
          <JobSelector />
        </div>
        <ToolBar />
      </div>
      <div className="grid gap-6 lg:grid-cols-[1fr_350px]">
        <LookPreview />
        <SelectedAvatarParts />
      </div>
      <ItemSelectionSidebar />
    </div>
  );
}
