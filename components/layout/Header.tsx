"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";

const navigation = [
  { name: "Dashboard", href: "/dashboard" },
  { name: "Markets", href: "/markets" },
  { name: "Disputes", href: "/disputes" },
  { name: "Juror Panel", href: "/juror" },
  { name: "Sentinel", href: "/sentinel" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <div className="flex items-center justify-center w-10 h-10 rounded-lg gradient-primary">
            <span className="text-xl font-bold text-white">A</span>
          </div>
          <span className="text-xl font-bold gradient-text">Adjudica</span>
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center space-x-1">
          {navigation.map((item) => {
            const isActive = pathname === item.href || pathname?.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                  isActive
                    ? "bg-accent text-accent-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Wallet Connect Placeholder */}
        <div className="flex items-center space-x-4">
          <Link href="/profile">
            <Button variant="ghost" size="sm" className="hidden md:flex">
              Profile
            </Button>
          </Link>
          <Button className="gradient-primary text-white font-medium">
            Connect Wallet
          </Button>
        </div>
      </div>
    </header>
  );
}
