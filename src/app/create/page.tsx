"use client";
import JobSelector from "./_components/job-selector";
import ToolBar from "./_components/tool-bar";
import LookPreview from "./_components/look-preview";
import SelectedAvatars from "./_components/selected-avatars";

export default function CreatePage() {
  return (
    <div className="space-y-6 py-4">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold">아바타 룩 시뮬레이션</h1>
          <JobSelector />
        </div>
        <ToolBar />
      </div>
      <div className="grid gap-6 lg:grid-cols-[1fr_350px]">
        <LookPreview />
        <SelectedAvatars />
      </div>

      {/* 아이템 선택 사이드바 */}
      {/* <ItemSelectionSidebar
        isOpen={isSidebarOpen}
        onOpenChange={setIsSidebarOpen}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        items={getCurrentItems()}
        selectedItems={selectedItems}
        onSelectItem={handleSelectItem}
      /> */}
    </div>
  );
}
