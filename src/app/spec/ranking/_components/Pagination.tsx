import { Button } from "@/app/_components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getPageRange } from "../../utils";

interface Props {
  currentPage: number;
  totalPages: number;
  handlePageChange: (page: number) => void;
}

export default function Pagination({
  currentPage,
  totalPages,
  handlePageChange,
}: Props) {
  return (
    <div className="flex items-center justify-center space-x-2 pt-6">
      <Button
        variant="outline"
        size="icon"
        className="rounded-full bg-transparent hidden sm:block"
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>

      {getPageRange(currentPage, totalPages).map((page, index) => (
        <div key={index}>
          {page === "..." ? (
            <span className="px-0 sm:px-3 py-2 text-muted-foreground">...</span>
          ) : (
            <Button
              variant={currentPage === page ? "default" : "outline"}
              size="icon"
              className="rounded-full"
              onClick={() => handlePageChange(page as number)}
            >
              {page}
            </Button>
          )}
        </div>
      ))}

      <Button
        variant="outline"
        size="icon"
        className="rounded-full bg-transparent hidden sm:block"
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  );
}
