import AvatarFilterModal from "@/app/list/_components/AvatarFilterModal";
import FilterSection from "@/app/list/_components/FilterSection";
import LookListSection from "@/app/list/_components/LookListSection";

export default function ListPage() {
  return (
    <div className="space-y-4 py-4">
      <div className="sticky top-16 z-10 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 py-4">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <h1 className="hidden md:block text-2xl font-bold">룩 목록</h1>
          <FilterSection />
        </div>
      </div>
      <LookListSection />
      <AvatarFilterModal />
    </div>
  );
}
