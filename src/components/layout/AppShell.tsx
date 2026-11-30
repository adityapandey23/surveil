import { Link, Outlet, useLocation } from "react-router-dom";
import { Plug2, Server, Zap, ScrollText, SlidersHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/setup", icon: Plug2, label: "Setup" },
  { to: "/ecs", icon: Server, label: "ECS" },
  { to: "/lambda", icon: Zap, label: "Lambda" },
  { to: "/logs", icon: ScrollText, label: "Logs" },
  { to: "/settings", icon: SlidersHorizontal, label: "Settings" },
] as const;

export function AppShell() {
  const { pathname } = useLocation();

  return (
    <div className="flex h-screen bg-background text-foreground">
      <nav className="flex w-14 flex-col items-center gap-1 border-r border-border bg-sidebar py-3">
        {NAV.map(({ to, icon: Icon, label }) => (
          <Link
            key={to}
            to={to}
            title={label}
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-md text-sidebar-foreground transition-colors hover:bg-sidebar-accent",
              pathname.startsWith(to) &&
                "bg-sidebar-accent text-sidebar-primary font-medium",
            )}
          >
            <Icon size={18} />
          </Link>
        ))}
      </nav>
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}
