import { cn } from "@/lib/utils";
import { getRarityBGColor } from "../utils";
interface Props {
  grade: string;
  name: string;
}
export default function SetBadge({ grade, name }: Props) {
  return (
    name && (
      <span
        className={cn(
          "px-1 py-px rounded-xs text-white font-bold text-xs",
          getRarityBGColor(grade.replace(/\d/, ""))
        )}
      >
        {name}
      </span>
    )
  );
}
