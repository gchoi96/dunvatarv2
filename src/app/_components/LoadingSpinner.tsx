import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

export default function LoadingSpinner({
  className,
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("flex justify-center py-8 items-center", className)}>
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
    </div>
  );
}
