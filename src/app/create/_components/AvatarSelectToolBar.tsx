import { Button } from "@/app/_components/ui/button";
import { Input } from "@/app/_components/ui/input";
import { Filter, Search, X } from "lucide-react";
import { SLOT_MAP } from "@/lib/constants";
import { useCreateStore } from "@/stores";
import { AVATAR_PART_ORDER_TYPE, SLOT } from "@/lib/enum";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/app/_components/ui/dropdown-menu";

export default function AvatarSelectToolBar() {
  const setIsSidebarOpen = useCreateStore((state) => state.setIsSidebarOpen);
  const selectedSlot = useCreateStore((state) => state.selectedSlot);
  const setSelectedSlot = useCreateStore((state) => state.setSelectedSlot);
  const searchQuery = useCreateStore((state) => state.searchQuery);
  const setSearchQuery = useCreateStore((state) => state.setSearchQuery);
  const orderType = useCreateStore((state) => state.orderType);
  const setOrderType = useCreateStore((state) => state.setOrderType);

  const handleOrderTypeChange = (orderType: string) => {
    setOrderType(orderType as AVATAR_PART_ORDER_TYPE);
  };
  const handleCloseSidebar = () => {
    setIsSidebarOpen(false);
  };

  const handleSlotChange = (slot: SLOT) => () => {
    setSelectedSlot(slot);
  };

  const handleSearchQueryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  return (
    <>
      <div className="flex items-center justify-between p-4 border-b">
        <h2 className="text-lg font-semibold">아바타 선택</h2>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleCloseSidebar}
          className="hidden md:block"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>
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
      <div className="p-4 border-b">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="아이템 이름으로 검색"
            value={searchQuery}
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
                <DropdownMenuRadioItem value={AVATAR_PART_ORDER_TYPE.PRICE}>
                  가격순
                </DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </>
  );
}
