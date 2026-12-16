import { Button } from "./Button.tsx";

export type PaginationProps = {
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
};

export function Pagination({ page, pageCount, onPageChange }: PaginationProps) {
  return (
    <nav className="nb-pagination">
      <Button variant="outline" size="sm" onClick={() => onPageChange(page - 1)}>
        Previous
      </Button>
      <span>
        Page {page} of {pageCount}
      </span>
      <Button variant="outline" size="sm" onClick={() => onPageChange(page + 1)}>
        Next
      </Button>
    </nav>
  );
}
