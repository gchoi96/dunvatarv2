import DyeSelector from "./dye-selector";
import SelectedAvatarCard from "./selected-avatar-card";

export default function SlotInfo() {
  const selectedItem = {
    id: "123",
    name: "test",
    imageUrl: "https://img-api.neople.co.kr/df/items/123",
  };
  const slot = {
    id: "123",
    display: "test",
  };
  return (
    <div key={slot.id}>
      <div className="text-sm font-medium text-muted-foreground mb-2">
        {slot.display}
      </div>
      {selectedItem ? (
        <div className="space-y-3">
          <SelectedAvatarCard />
          <DyeSelector />
        </div>
      ) : (
        <div className="rounded-xl border border-dashed p-4 text-center text-sm text-muted-foreground">
          선택된 {slot.display} 아이템이 없습니다
        </div>
      )}
    </div>
  );
}
