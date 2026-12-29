import Link from "next/link";
import { Logo } from "@/components/brand/Logo";

export function Header() {
  return (
    <header className="border-b border-border bg-surface">
      <div className="flex h-[var(--header-height)] w-full items-center px-5 sm:px-8">
        <Link href="/" aria-label="Home" className="inline-flex items-center">
          <Logo className="h-11 w-11" />
        </Link>
      </div>
    </header>
  );
}
