"use client";

import { Tooltip, TooltipContent } from "@/app/_components/ui/tooltip";
import { DYE_COLOR_MAP } from "@/lib/constants";
import { TooltipTrigger } from "@radix-ui/react-tooltip";

interface ColorPaletteProps {
  onColorSelect: (color: number) => void;
  selectedColor?: string;
}

export function ColorPalette({
  onColorSelect,
  selectedColor,
}: ColorPaletteProps) {
  return (
    <div className="w-[80dvw] flex flex-wrap gap-1 md:w-[332px]">
      {Object.entries(DYE_COLOR_MAP).map(([key, color]) => (
        <Tooltip key={color.code}>
          <TooltipTrigger>
            <button
              className={`w-6 h-6 rounded border-2 transition-all hover:scale-110 ${
                selectedColor === color.code
                  ? "border-primary shadow-md"
                  : "border-gray-300"
              }`}
              style={{
                backgroundColor: color.code,
                backgroundImage: "none",
                backgroundSize: "auto",
                backgroundPosition: "auto",
              }}
              onClick={() => onColorSelect(Number(key))}
            />
          </TooltipTrigger>
          <TooltipContent>
            <p>{color.display}</p>
          </TooltipContent>
        </Tooltip>
      ))}
    </div>
  );
}
