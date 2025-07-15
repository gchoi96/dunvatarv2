import { useListStore } from "@/stores";
import { Input } from "@/app/_components/ui/input";

export default function AvatarFilterSearch() {
  const { searchQuery, setSearchQuery } = useListStore();
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };
  return (
    <div className="relative">
      <Input
        placeholder="아바타 검색"
        value={searchQuery}
        onChange={handleChange}
        className="pr-16"
      />
    </div>
  );
}
