import { afterEach, expect, test } from "bun:test";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { Button, DataTable, NimbusProvider, TextField } from "./index.ts";

afterEach(cleanup);

test("Button calls onClick", () => {
  let clicks = 0;
  render(
    <NimbusProvider>
      <Button onClick={() => clicks++}>Save</Button>
    </NimbusProvider>,
  );
  fireEvent.click(screen.getByRole("button", { name: "Save" }));
  expect(clicks).toBe(1);
});

test("TextField reports changes", () => {
  let value = "";
  render(<TextField label="Title" value="" onChange={(next) => (value = next)} />);
  fireEvent.change(screen.getByLabelText("Title"), { target: { value: "Dune" } });
  expect(value).toBe("Dune");
});

test("DataTable renders rows", () => {
  render(
    <DataTable
      data={[{ id: "1", title: "Dune" }]}
      columns={[{ id: "title", header: "Title", cell: (row) => row.title }]}
      getRowId={(row) => row.id}
    />,
  );
  expect(screen.getByText("Dune")).toBeTruthy();
});
