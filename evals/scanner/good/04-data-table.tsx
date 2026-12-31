import { TableRow, TableCell } from "@/components/ui/table"
import { formatMoney } from "@/lib/format"

export function InvoiceRow({ invoice }: { invoice: Invoice }) {
  return (
    <TableRow className="border-b hover:bg-muted/50">
      <TableCell className="px-3 py-2">{invoice.number}</TableCell>
      <TableCell className="px-3 py-2 text-end tabular-nums">{formatMoney(invoice.total)}</TableCell>
    </TableRow>
  )
}

export function InvoiceList({ invoices }: { invoices: Invoice[] }) {
  return (
    <ul className="rounded-lg border">
      {invoices.map((i) => (
        <li
          key={i.id}
          className="flex justify-between border-b px-4 py-3 last:border-b-0"
        >
          <span>{i.number}</span>
        </li>
      ))}
    </ul>
  )
}
