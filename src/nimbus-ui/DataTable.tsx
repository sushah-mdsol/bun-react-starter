import type { ReactNode } from "react";

export type SortState = { columnId: string; direction: "asc" | "desc" };

export type Column<Row> = {
  id: string;
  header: ReactNode;
  cell: (row: Row) => ReactNode;
  sortable?: boolean;
};

export type DataTableProps<Row> = {
  data: Row[];
  columns: Column<Row>[];
  getRowId: (row: Row) => string;
  sort?: SortState;
  onSortChange?: (sort: SortState) => void;
  loading?: boolean;
  emptyMessage?: string;
};

export function DataTable<Row>({
  data,
  columns,
  getRowId,
  sort,
  onSortChange,
  loading = false,
  emptyMessage = "Nothing to show",
}: DataTableProps<Row>) {
  return (
    <div className="nb-table-wrap">
      <table className="nb-table">
        <thead>
          <tr>
            {columns.map((column) => (
              <th
                key={column.id}
                data-sortable={column.sortable ? "true" : undefined}
                onClick={() =>
                  column.sortable &&
                  onSortChange?.({
                    columnId: column.id,
                    direction: sort?.direction === "asc" ? "desc" : "asc",
                  })
                }
              >
                {column.header}
                {sort?.columnId === column.id ? (sort.direction === "asc" ? " ↑" : " ↓") : ""}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {loading
            ? [0, 1, 2, 3, 4].map((n) => (
                <tr key={n}>
                  {columns.map((column) => (
                    <td key={column.id}>
                      <div className="nb-skeleton" />
                    </td>
                  ))}
                </tr>
              ))
            : data.map((row) => (
                <tr key={getRowId(row)}>
                  {columns.map((column) => (
                    <td key={column.id}>{column.cell(row)}</td>
                  ))}
                </tr>
              ))}
          {!loading && data.length === 0 ? (
            <tr>
              <td className="nb-empty" colSpan={columns.length}>
                {emptyMessage}
              </td>
            </tr>
          ) : null}
        </tbody>
      </table>
    </div>
  );
}
