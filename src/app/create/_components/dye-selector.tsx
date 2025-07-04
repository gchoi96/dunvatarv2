import { ColorPalette } from "@/app/create/_components/color-palette";
import { Button } from "@/app/_components/ui/button";
import { Palette } from "lucide-react";

export default function DyeSelector() {
  let currentColor = "red";
  const showColorPalette = "red";
  const itemKey = "red";
  const handleColorSelect = (itemKey: string, color: string) => {
    console.log(itemKey, color);
  };
  return (
    <div className="space-y-2 pl-3">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">염색</span>
        <Button
          variant="outline"
          size="sm"
          className="rounded-full h-8 bg-transparent"
        >
          <Palette className="mr-2 h-3 w-3" />
          색상 선택
        </Button>
      </div>

      {currentColor && (
        <div className="flex items-center gap-2 text-sm">
          <span>현재 색상:</span>
          <div
            className="w-4 h-4 rounded border"
            style={{
              backgroundColor:
                currentColor === "transparent" ? "#f0f0f0" : currentColor,
            }}
          />
          <span className="text-muted-foreground">
            {currentColor === "transparent" ? "기본색" : currentColor}
          </span>
        </div>
      )}

      {showColorPalette === itemKey && (
        <div className="p-3 border rounded-lg bg-muted/30">
          <ColorPalette
            onColorSelect={(color) => handleColorSelect(itemKey, color)}
            selectedColor={currentColor}
          />
        </div>
      )}
    </div>
  );
}
