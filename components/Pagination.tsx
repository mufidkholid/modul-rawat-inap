import { Button } from "@/components/ui/button";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onChangePage: (page: number) => void;
}

export default function Pagination({ currentPage, totalPages, onChangePage }: PaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-between pt-2 border-t mt-4">
      <Button variant="outline" size="sm" disabled={currentPage === 1} onClick={() => onChangePage(currentPage - 1)}>
        ← Previous
      </Button>

      <span className="text-sm text-gray-600">
        Halaman {currentPage} dari {totalPages}
      </span>

      <Button variant="outline" size="sm" disabled={currentPage === totalPages} onClick={() => onChangePage(currentPage + 1)}>
        Next →
      </Button>
    </div>
  );
}
