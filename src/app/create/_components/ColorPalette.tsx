"use client";

interface ColorPaletteProps {
  onColorSelect: (color: string) => void;
  selectedColor?: string;
}

const colors = [
  // 첫 번째 줄
  [
    "transparent",
    "#40E0D0",
    "#808080",
    "#FF6B6B",
    "#FFD93D",
    "#6BCF7F",
    "#74C0FC",
    "#845EC2",
    "#FF8CC8",
    "#C34A36",
  ],
  // 두 번째 줄
  [
    "#E0E0E0",
    "#FF4757",
    "#FFA502",
    "#2ED573",
    "#00CEC9",
    "#74B9FF",
    "#A29BFE",
    "#FD79A8",
    "#FDCB6E",
    "#6C5CE7",
  ],
  // 세 번째 줄
  [
    "#A0A0A0",
    "#8B0000",
    "#FF8C00",
    "#32CD32",
    "#008B8B",
    "#4169E1",
    "#8A2BE2",
    "#8B008B",
    "#D2691E",
    "#696969",
  ],
  // 네 번째 줄
  [
    "#800000",
    "#8B4513",
    "#9ACD32",
    "#2F4F4F",
    "#483D8B",
    "#663399",
    "#8B008B",
    "#A0522D",
  ],
];

export function ColorPalette({
  onColorSelect,
  selectedColor,
}: ColorPaletteProps) {
  return (
    <div className="space-y-1">
      {colors.map((row, rowIndex) => (
        <div key={rowIndex} className="flex gap-1">
          {row.map((color, colorIndex) => (
            <button
              key={`${rowIndex}-${colorIndex}`}
              className={`w-6 h-6 rounded border-2 transition-all hover:scale-110 ${
                selectedColor === color
                  ? "border-primary shadow-md"
                  : "border-gray-300"
              }`}
              style={{
                backgroundColor:
                  color === "transparent" ? "transparent" : color,
                backgroundImage:
                  color === "transparent"
                    ? "linear-gradient(45deg, #ccc 25%, transparent 25%), linear-gradient(-45deg, #ccc 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #ccc 75%), linear-gradient(-45deg, transparent 75%, #ccc 75%)"
                    : "none",
                backgroundSize: color === "transparent" ? "8px 8px" : "auto",
                backgroundPosition:
                  color === "transparent"
                    ? "0 0, 0 4px, 4px -4px, -4px 0px"
                    : "auto",
              }}
              onClick={() => onColorSelect(color)}
              title={color === "transparent" ? "기본색" : color}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
