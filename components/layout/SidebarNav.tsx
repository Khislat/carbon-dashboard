"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const items = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/dashboard/companies", label: "Companies" },
  { href: "/dashboard/posts", label: "Notes" },
] as const;

type Props = {
  onNavigate?: () => void;
};

export function SidebarNav({ onNavigate }: Props) {
  const pathname = usePathname();

  return (
    <nav className="flex h-full flex-col border-r border-zinc-800 bg-zinc-900/80 px-3 py-4 backdrop-blur-sm">
      <div className="mb-6 px-2">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-400/90">
          HanaLoop
        </p>
        <p className="mt-1 text-sm font-semibold text-white">Carbon cockpit</p>
      </div>
      <ul className="space-y-1">
        {items.map((item) => {
          const active =
            pathname === item.href ||
            (item.href !== "/dashboard" && pathname.startsWith(item.href));
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={onNavigate}
                className={cn(
                  "block rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-emerald-500/15 text-emerald-200"
                    : "text-zinc-400 hover:bg-zinc-800/80 hover:text-zinc-100"
                )}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="mt-auto border-t border-zinc-800 pt-4">
        <Link
          href="/"
          onClick={onNavigate}
          className="block rounded-lg px-3 py-2 text-sm text-zinc-500 hover:text-zinc-300"
        >
          ← Home
        </Link>
      </div>
    </nav>
  );
}
