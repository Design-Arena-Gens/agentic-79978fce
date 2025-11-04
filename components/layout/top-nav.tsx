"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "next-themes";

const links = [
  { href: "/", label: "Explore" },
  { href: "/owner", label: "Owner" },
  { href: "/admin", label: "Admin" }
];

export function TopNav() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="glass-panel fixed left-1/2 top-6 z-50 flex w-[min(920px,92%)] -translate-x-1/2 items-center justify-between px-6 py-3"
    >
      <Link href="/" className="text-lg font-semibold tracking-tight text-white">
        ADU PG Locator
      </Link>
      <div className="flex items-center gap-4 text-sm">
        {links.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className="relative flex items-center gap-2 px-2 py-1 font-medium text-white/70 transition hover:text-white"
            >
              {isActive && (
                <motion.span
                  layoutId="nav-active"
                  className="absolute inset-0 rounded-full bg-white/10"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">{link.label}</span>
            </Link>
          );
        })}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          className="rounded-full border border-white/15 bg-white/10 text-white/80 hover:bg-white/20"
        >
          {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
        </Button>
        <Button asChild>
          <Link href="/login">Sign In</Link>
        </Button>
      </div>
    </motion.nav>
  );
}
