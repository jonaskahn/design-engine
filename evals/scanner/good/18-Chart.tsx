import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"

const palette = { north: "#2f6f5e", south: "#c98b2b", west: "#5b5fc7" } // categorical, checked for CVD
export function Sales({ data }: { data: Row[] }) {
  return (
    <figure>
      <BarChart width={640} height={280} data={data} role="img" aria-label="Sales by region, 2026">
        <CartesianGrid vertical={false} stroke="var(--line)" />
        <XAxis dataKey="month" tickLine={false} />
        <Bar dataKey="north" fill={palette.north} /><Bar dataKey="south" fill={palette.south} />
      </BarChart>
      <figcaption>Sales by region, in thousand euro. Source: ledger export.</figcaption>
    </figure>
  )
}
