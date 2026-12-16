import { useState } from "react";
import "./index.css";
import {
  Button,
  DataTable,
  Dialog,
  NimbusProvider,
  PageHeader,
  Pagination,
  Select,
  Spinner,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  TextField,
  ToastProvider,
  useToast,
} from "./nimbus-ui";
import type { SortState } from "./nimbus-ui";

type Book = { id: string; title: string; author: string; year: number };

const books: Book[] = [
  { id: "1", title: "Dune", author: "Frank Herbert", year: 1965 },
  { id: "2", title: "Neuromancer", author: "William Gibson", year: 1984 },
  { id: "3", title: "Piranesi", author: "Susanna Clarke", year: 2020 },
  { id: "4", title: "Cosmos", author: "Carl Sagan", year: 1980 },
];

function Showcase() {
  const toast = useToast();
  const [tab, setTab] = useState("components");
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("scifi");
  const [sort, setSort] = useState<SortState>({ columnId: "title", direction: "asc" });
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState(false);

  const rows = [...books].sort((a, b) => {
    const left = String(a[sort.columnId as keyof Book]);
    const right = String(b[sort.columnId as keyof Book]);
    return sort.direction === "asc" ? left.localeCompare(right) : right.localeCompare(left);
  });

  return (
    <>
      <PageHeader title="Library Manager" />
      <Tabs value={tab} onValueChange={setTab}>
        <TabsList>
          <TabsTrigger value="components">Components</TabsTrigger>
          <TabsTrigger value="other">Other tab</TabsTrigger>
        </TabsList>
        <div style={{ padding: 24, display: "grid", gap: 24 }}>
          <TabsContent value="components">
            <h1 style={{ margin: "0 0 16px" }}>Nimbus UI</h1>

            <section style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
              <Button>Solid</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="danger">Danger</Button>
              <Button variant="ghost">Ghost</Button>
              <Button loading>Saving</Button>
              <Button disabled>Disabled</Button>
              <Button size="sm" onClick={() => toast.show("Book saved")}>
                Show toast
              </Button>
              <Button size="sm" variant="outline" onClick={() => setOpen(true)}>
                Open dialog
              </Button>
              <Spinner size="sm" />
              <Spinner />
              <Spinner size="lg" />
            </section>

            <section style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
              <TextField label="Title" value={title} onChange={setTitle} placeholder="Dune" />
              <TextField
                label="Year"
                type="number"
                value=""
                onChange={() => {}}
                error="Enter a valid year"
              />
              <Select
                label="Genre"
                value={genre}
                onValueChange={setGenre}
                options={[
                  { value: "fiction", label: "Fiction" },
                  { value: "scifi", label: "Sci-Fi" },
                  { value: "history", label: "History" },
                ]}
              />
            </section>

            <DataTable
              data={rows}
              getRowId={(row) => row.id}
              sort={sort}
              onSortChange={setSort}
              columns={[
                { id: "title", header: "Title", sortable: true, cell: (row) => row.title },
                { id: "author", header: "Author", sortable: true, cell: (row) => row.author },
                { id: "year", header: "Year", sortable: true, cell: (row) => row.year },
              ]}
            />
            <Pagination page={page} pageCount={3} onPageChange={setPage} />
          </TabsContent>
          <TabsContent value="other">
            <p>The other tab.</p>
          </TabsContent>
        </div>
      </Tabs>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        title="Delete book"
        footer={
          <>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={() => setOpen(false)}>
              Delete
            </Button>
          </>
        }
      >
        <p>Delete &quot;Dune&quot;? This cannot be undone.</p>
      </Dialog>
    </>
  );
}

export function App() {
  return (
    <NimbusProvider>
      <ToastProvider>
        <Showcase />
      </ToastProvider>
    </NimbusProvider>
  );
}
