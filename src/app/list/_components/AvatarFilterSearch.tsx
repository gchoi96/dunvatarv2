import { useListStore } from "@/stores";
import { Input } from "@/app/_components/ui/input";

export default function AvatarFilterSearch() {
  const { searchQuery, setSearchQuery } = useListStore();
  return (
    <div className="relative">
      <Input
        placeholder="아바타 검색"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="pr-16"
      />
    </div>
  );
}
