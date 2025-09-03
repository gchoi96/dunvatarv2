import { ColorPalette } from "@/app/create/_components/ColorPalette";
import { Button } from "@/app/_components/ui/button";
import { Palette } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/app/_components/ui/dialog";
import { useState } from "react";

import { SLOT } from "@/lib/enum";
import { useCreateStore } from "@/stores/createStore";

export default function DyeSelector({ slot }: { slot: SLOT }) {
  const [open, setOpen] = useState(false);
  const updateDyeColor = useCreateStore((state) => state.updateDyeColor);

  const handleColorSelect = (color: number) => {
    updateDyeColor(slot, color);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="rounded-full h-8 w-8 cursor-pointer"
        >
          <Palette />
        </Button>
      </DialogTrigger>
      <DialogContent className="w-fit px-9">
        <DialogTitle>염색</DialogTitle>
        <ColorPalette onColorSelect={handleColorSelect} selectedColor={"1"} />
      </DialogContent>
    </Dialog>
  );
}
