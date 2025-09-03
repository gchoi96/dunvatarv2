import { Input } from "@/app/_components/ui/input";
import { useListStore } from "@/stores/listStore";
import { debounce } from "lodash";

export default function AvatarFilterSearch() {
  const setSearchQuery = useListStore((state) => state.setSearchQuery);
  const handleChange = debounce((e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  }, 200);
  return (
    <div className="relative">
      <Input
        placeholder="아바타 검색"
        onChange={handleChange}
        className="pr-16"
      />
    </div>
  );
}
