# Nimbus UI

Component kit for the Library Manager rebuild. React 19, TypeScript, plain CSS variables.

```tsx
import { NimbusProvider, ToastProvider, PageHeader } from "./nimbus-ui";

<NimbusProvider theme="auto">
  <ToastProvider>
    <PageHeader title="Library Manager" />
  </ToastProvider>
</NimbusProvider>;
```

Wrap the app in `NimbusProvider` (it sets the design tokens) and `ToastProvider` (needed for `useToast`).

## Components

| Component                                        | Props                                                                                                                    |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| `Button`                                         | `variant` (`solid`, `outline`, `danger`, `ghost`), `size` (`sm`, `md`), `loading`, `disabled`, `type`, `onClick`         |
| `TextField`                                      | `label`, `value`, `onChange(value)`, `name`, `type`, `placeholder`, `error`                                              |
| `Select`                                         | `label`, `options` (`{ value, label }`), `value`, `onValueChange(value)`, `name`, `placeholder`                          |
| `DataTable<Row>`                                 | `data`, `columns` (`{ id, header, cell(row), sortable }`), `getRowId`, `sort`, `onSortChange`, `loading`, `emptyMessage` |
| `Pagination`                                     | `page` (1-based), `pageCount`, `onPageChange`                                                                            |
| `Dialog`                                         | `open`, `onOpenChange`, `title`, `children`, `footer`, `container`                                                       |
| `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent` | `value`, `onValueChange` on `Tabs`; `value` on the others                                                                |
| `Spinner`                                        | `size` (`sm`, `md`, `lg`)                                                                                                |
| `PageHeader`                                     | `title`                                                                                                                  |
| `useToast()`                                     | `show(message, { tone, durationMs })`                                                                                    |

## Not included

Virtualised tables, date pickers, form validation, routing integration and an imperative dialog API.
