import Link from "next/link"
import { House, Receipt, User } from "@phosphor-icons/react"
const items = [{ href: "/", label: "Home", Icon: House }, { href: "/bills", label: "Bills", Icon: Receipt }, { href: "/me", label: "Me", Icon: User }]
export function BottomNav({ path }: { path: string }) {
  return (
    <nav aria-label="Main" className="mobile-nav fixed inset-x-0 bottom-0 grid grid-cols-3 border bg-background">
      {items.map(({ href, label, Icon }) => (
        <Link key={href} href={href} aria-current={path === href ? "page" : undefined} className="flex min-h-14 flex-col items-center justify-center text-xs aria-[current]:font-semibold">
          <Icon size={24} aria-hidden /> {label}
        </Link>
      ))}
    </nav>
  )
}
