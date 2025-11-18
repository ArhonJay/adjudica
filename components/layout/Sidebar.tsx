"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageSquarePlus, Sparkles, Users, MessageSquare, Gift, Store, LayoutDashboard, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export function Sidebar() {
  const pathname = usePathname();

  const services = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Marketplace", href: "/markets", icon: Store },
    { name: "Disputes", href: "/disputes", icon: MessageSquare },
    { name: "Sentinel", href: "/sentinel", icon: Sparkles },
    { name: "Juror", href: "/juror", icon: Users },
    { name: "Profile", href: "/profile", icon: Users },
    { name: "Rewards", href: "/rewards", icon: Trophy },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-56 border-r border-border bg-background flex flex-col">
      {/* Logo */}
      <div className="p-4">
        <Link href="/" className="flex items-center gap-2 group">
          <img 
            src="/adjudica logo.png" 
            alt="Adjudica Logo" 
            className="w-6 h-6 object-contain"
          />
          <span className="font-semibold text-foreground">Adjudica</span>
        </Link>
      </div>

      {/* New Chat Button */}
      <div className="px-3 pb-3">
        <Link href="/">
          <Button variant="outline" className="w-full justify-start gap-2 text-sm font-normal">
            <MessageSquarePlus className="w-4 h-4" />
            New Chat
          </Button>
        </Link>
      </div>

      <Separator />

      {/* Services Section */}
      <div className="flex-1 overflow-auto py-3">
        <div className="px-3">
          <h3 className="mb-2 px-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Services
          </h3>
          <div className="space-y-1">
            {services.map((service) => {
              const Icon = service.icon;
              const isActive = pathname === service.href || pathname?.startsWith(service.href + "/");
              return (
                <Link
                  key={service.href}
                  href={service.href}
                  className={`flex items-center gap-2 px-2 py-1.5 rounded-md text-sm transition-colors ${
                    isActive
                      ? "bg-accent text-accent-foreground font-medium"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {service.name}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Recent Chats */}
        <div className="px-3 mt-6">
          <h3 className="mb-2 px-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Recent Chats
          </h3>
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <MessageSquare className="w-8 h-8 text-muted-foreground/50 mb-2" />
            <p className="text-xs text-muted-foreground">
              No conversations yet!
            </p>
            <p className="text-xs text-muted-foreground">
              Start a new chat to see it here.
            </p>
          </div>
        </div>
      </div>

      <Separator />

      {/* Bottom Section */}
      <div className="p-3 space-y-2">
        <Button variant="ghost" className="w-full justify-start gap-2 text-sm font-normal">
          <Gift className="w-4 h-4" />
          Feedback
        </Button>
        
        <div className="flex items-center gap-2 px-2 py-1.5">
          <div className="w-7 h-7 rounded-full bg-muted flex items-center justify-center">
            <span className="text-xs font-medium">GU</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium">Guest User</p>
            <p className="text-xs text-muted-foreground truncate">Sign in to save progress</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
