import { Button } from "@/app/_components/ui/button";
import { Input } from "@/app/_components/ui/input";
import { Filter, Search } from "lucide-react";
import { SLOT_MAP } from "@/lib/constants";

import { AVATAR_PART_ORDER_TYPE, SLOT } from "@/lib/enum";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/app/_components/ui/dropdown-menu";
import { debounce } from "lodash";
import { useCreateStore } from "@/stores/createStore";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/_components/ui/select";

interface Props {
  isMobile: boolean;
}
export default function AvatarSelectToolBar({ isMobile = false }: Props) {
  const [
    selectedSlot,
    setSelectedSlot,
    setSearchQuery,
    orderType,
    setOrderType,
  ] = useCreateStore((state) => [
    state.selectedSlot,
    state.setSelectedSlot,
    state.setSearchQuery,
    state.orderType,
    state.setOrderType,
  ]);

  const handleOrderTypeChange = (orderType: string) => {
    setOrderType(orderType as AVATAR_PART_ORDER_TYPE);
  };

  const handleSlotChange = (slot: SLOT) => () => {
    setSelectedSlot(slot);
  };

  const handleSearchQueryChange = debounce(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setSearchQuery(e.target.value);
    },
    200
  );

  return (
    <>
      {!isMobile && (
        <div className="flex flex-wrap gap-1 p-4 border-b">
          {Object.values(SLOT_MAP).map((slot) => (
            <Button
              key={slot.id}
              variant={selectedSlot === slot.id ? "default" : "outline"}
              size="sm"
              className="text-xs"
              onClick={handleSlotChange(slot.id as SLOT)}
            >
              {slot.display}
            </Button>
          ))}
        </div>
      )}
      <div className="p-4 border-b">
        <div className="flex flex-row gap-2">
          {isMobile && (
            <Select value={selectedSlot} onValueChange={setSelectedSlot}>
              <SelectTrigger className="w-[100px] rounded-full">
                <SelectValue placeholder="부위" />
              </SelectTrigger>
              <SelectContent>
                {Object.values(SLOT_MAP).map((slot) => (
                  <SelectItem key={slot.id} value={slot.id}>
                    {slot.display}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="아이템 이름으로 검색"
              onChange={handleSearchQueryChange}
              className="pl-10"
            />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="default"
                  size="sm"
                  className="absolute right-1 top-1/2 -translate-y-1/2 h-6 px-2"
                >
                  <Filter className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-20">
                <DropdownMenuRadioGroup
                  value={orderType}
                  onValueChange={handleOrderTypeChange}
                >
                  <DropdownMenuRadioItem value={AVATAR_PART_ORDER_TYPE.NAME}>
                    이름순
                  </DropdownMenuRadioItem>
                  <DropdownMenuRadioItem
                    value={AVATAR_PART_ORDER_TYPE.POPULARITY}
                  >
                    인기순
                  </DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </>
  );
}
