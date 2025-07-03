import { Input } from "@/app/_components/ui/input";
import { useAvatarFilterStore } from "@/stores/list-store";

export default function AvatarFilterSearch() {
  const { searchQuery, setSearchQuery } = useAvatarFilterStore();
  return (
    <div className="relative">
      <Input
        placeholder="아이템 이름으로 검색"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="pr-16"
      />
    </div>
  );
}
