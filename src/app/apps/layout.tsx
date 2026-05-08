"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Zap, ArrowLeft, Battery, Sun } from "lucide-react";
import ThemeProvider, { useTheme } from "@/components/ThemeProvider";
import { Moon, Sun as SunIcon } from "lucide-react";
import { motion } from "framer-motion";

const apps = [
  { name: "Battery Analytics", href: "/apps/battery", icon: Battery, color: "text-blue-500" },
  { name: "Solar Dashboard", href: "/apps/solar", icon: Sun, color: "text-yellow-500" },
];

function AppNav({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950">
      {/* App topbar */}
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-2xl bg-white/80 dark:bg-black/70 border-b border-neutral-200/60 dark:border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="flex items-center gap-2 text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-colors text-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Back to Site</span>
            </Link>

            <div className="w-px h-5 bg-neutral-200 dark:bg-white/10" />

            <Link href="/" className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center">
                <Zap className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="text-sm font-bold text-neutral-900 dark:text-white">
                Globe<span className="text-primary"> Apps</span>
              </span>
            </Link>
          </div>

          <div className="flex items-center gap-1">
            {apps.map((app) => {
              const isActive = pathname === app.href;
              return (
                <Link
                  key={app.href}
                  href={app.href}
                  className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                    isActive
                      ? "text-primary bg-primary/10"
                      : "text-neutral-500 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-white/5"
                  }`}
                >
                  <app.icon className={`w-3.5 h-3.5 ${isActive ? "text-primary" : app.color}`} />
                  <span className="hidden sm:inline">{app.name}</span>
                </Link>
              );
            })}

            <div className="w-px h-5 bg-neutral-200 dark:bg-white/10 mx-1" />

            <button
              onClick={toggleTheme}
              className="w-8 h-8 rounded-lg bg-neutral-100/80 dark:bg-white/[0.06] flex items-center justify-center hover:bg-neutral-200/80 dark:hover:bg-white/10 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <SunIcon className="w-3.5 h-3.5 text-yellow-500" />
              ) : (
                <Moon className="w-3.5 h-3.5 text-neutral-500" />
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="pt-14">{children}</main>
    </div>
  );
}

export default function AppsLayout({ children }: { children: React.ReactNode }) {
  return <AppNav>{children}</AppNav>;
}
