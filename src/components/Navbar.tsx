"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X, Phone, Mail, Zap, Moon, Sun, MapPin, Battery, Sun as SunIcon, ChevronDown, LayoutGrid } from "lucide-react";
import Link from "next/link";
import { useTheme } from "@/components/ThemeProvider";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Products", href: "#products" },
  { name: "Solar", href: "#solar" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [appsOpen, setAppsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { theme, toggleTheme } = useTheme();
  const { scrollY } = useScroll();

  /* Hide navbar on scroll-down, show on scroll-up */
  useMotionValueEvent(scrollY, "change", (latest) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 50);
    if (latest > 300 && latest > prev) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  /* Track active section for highlight */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    navLinks.forEach((link) => {
      const el = document.querySelector(link.href);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      initial={{ y: 0 }}
      animate={{ y: hidden && !mobileOpen ? -120 : 0 }}
      transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      {/* ── Slim info strip (only visible at top before scroll) ── */}
      <motion.div
        initial={{ height: "auto", opacity: 1 }}
        animate={{
          height: scrolled ? 0 : "auto",
          opacity: scrolled ? 0 : 1,
        }}
        transition={{ duration: 0.3 }}
        className="hidden lg:block overflow-hidden bg-neutral-900 dark:bg-neutral-950 text-neutral-300 text-xs"
      >
        <div className="max-w-7xl mx-auto px-6 py-1.5 flex justify-between items-center">
          <div className="flex items-center gap-5">
            <a
              href="tel:+914224972301"
              className="flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="w-3 h-3" />
              +91 422 4972301
            </a>
            <span className="w-px h-3 bg-neutral-700" />
            <a
              href="mailto:globeautomation@gmail.com"
              className="flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="w-3 h-3" />
              globeautomation@gmail.com
            </a>
          </div>
          <div className="flex items-center gap-1.5 text-neutral-400">
            <MapPin className="w-3 h-3" />
            Coimbatore & Annur, Tamil Nadu
          </div>
        </div>
      </motion.div>

      {/* ── Main navbar ── */}
      <nav
        className={`transition-all duration-500 ${
          scrolled
            ? "backdrop-blur-2xl bg-white/75 dark:bg-black/70 shadow-[0_2px_30px_rgba(0,0,0,0.08)] dark:shadow-[0_2px_30px_rgba(0,0,0,0.4)] border-b border-neutral-200/60 dark:border-white/[0.06]"
            : "bg-white/0"
        }`}
      >
        <div
          className={`max-w-7xl mx-auto px-6 flex items-center justify-between transition-all duration-500 ${
            scrolled ? "py-3" : "py-4"
          }`}
        >
          {/* ── Logo ── */}
          <a href="#home" className="flex items-center gap-3 group relative">
            <div
              className={`rounded-xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center transition-all duration-500 group-hover:shadow-lg group-hover:shadow-primary/30 ${
                scrolled ? "w-9 h-9" : "w-10 h-10"
              }`}
            >
              <Zap className={`text-white transition-all ${scrolled ? "w-4 h-4" : "w-5 h-5"}`} />
            </div>
            <div className="flex flex-col">
              <div className="flex items-baseline gap-1">
                <span
                  className={`font-bold tracking-tight text-neutral-900 dark:text-white transition-all duration-500 ${
                    scrolled ? "text-lg" : "text-xl"
                  }`}
                >
                  Globe
                </span>
                <span
                  className={`font-bold tracking-tight text-primary transition-all duration-500 ${
                    scrolled ? "text-lg" : "text-xl"
                  }`}
                >
                  Automation
                </span>
              </div>
              <span
                className={`text-[9px] text-neutral-400 dark:text-neutral-500 tracking-[0.2em] uppercase leading-none transition-all duration-500 ${
                  scrolled ? "opacity-0 h-0 -mt-1" : "opacity-100 h-auto mt-0"
                }`}
              >
                Power & Energy Solutions
              </span>
            </div>
          </a>

          {/* ── Desktop links ── */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace("#", "");
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`relative px-3.5 py-2 text-[13px] font-medium rounded-lg transition-all duration-300 ${
                    isActive
                      ? "text-primary"
                      : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100/60 dark:hover:bg-white/5"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute bottom-0.5 left-3 right-3 h-[2px] rounded-full bg-primary"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}

            {/* Apps dropdown */}
            <div className="relative">
              <button
                onClick={() => setAppsOpen(!appsOpen)}
                onBlur={() => setTimeout(() => setAppsOpen(false), 200)}
                className="flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-medium rounded-lg transition-all duration-300 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100/60 dark:hover:bg-white/5"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                Apps
                <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${appsOpen ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {appsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 top-full mt-2 w-64 bg-white dark:bg-neutral-900 rounded-2xl shadow-xl shadow-black/10 dark:shadow-black/40 border border-neutral-200/60 dark:border-white/10 p-2 z-50"
                  >
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-neutral-400 px-3 py-2">Business Apps</p>
                    <Link
                      href="/apps/battery"
                      className="flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-neutral-50 dark:hover:bg-white/5 transition-colors group"
                    >
                      <div className="w-9 h-9 rounded-lg bg-blue-500/10 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                        <Battery className="w-4 h-4 text-blue-500" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-neutral-900 dark:text-white">Battery Analytics</p>
                        <p className="text-[11px] text-neutral-500">Fleet monitoring & health</p>
                      </div>
                    </Link>
                    <Link
                      href="/apps/solar"
                      className="flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-neutral-50 dark:hover:bg-white/5 transition-colors group"
                    >
                      <div className="w-9 h-9 rounded-lg bg-yellow-500/10 flex items-center justify-center group-hover:bg-yellow-500/20 transition-colors">
                        <SunIcon className="w-4 h-4 text-yellow-500" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-neutral-900 dark:text-white">Solar Dashboard</p>
                        <p className="text-[11px] text-neutral-500">Performance & savings</p>
                      </div>
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="w-px h-5 bg-neutral-200 dark:bg-white/10 mx-2" />

            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className="w-9 h-9 rounded-lg bg-neutral-100/80 dark:bg-white/[0.06] flex items-center justify-center hover:bg-neutral-200/80 dark:hover:bg-white/10 transition-all duration-300 border border-neutral-200/50 dark:border-white/[0.06]"
              aria-label="Toggle theme"
            >
              <motion.div
                key={theme}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                {theme === "dark" ? (
                  <Sun className="w-4 h-4 text-yellow-500" />
                ) : (
                  <Moon className="w-4 h-4 text-neutral-500" />
                )}
              </motion.div>
            </button>

            <a
              href="#contact"
              className="ml-3 px-5 py-2.5 bg-primary hover:bg-primary-light text-white text-sm font-semibold rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-[1px] active:translate-y-0"
            >
              Get Quote
            </a>
          </div>

          {/* ── Mobile controls ── */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href="tel:+919688233055"
              className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center"
              aria-label="Call us"
            >
              <Phone className="w-4 h-4 text-primary" />
            </a>

            <button
              onClick={toggleTheme}
              className="w-9 h-9 rounded-lg bg-neutral-100 dark:bg-white/10 flex items-center justify-center"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4 text-yellow-500" />
              ) : (
                <Moon className="w-4 h-4 text-neutral-500" />
              )}
            </button>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors ${
                mobileOpen
                  ? "bg-primary text-white"
                  : "bg-neutral-100 dark:bg-white/10 text-neutral-900 dark:text-white"
              }`}
              aria-label="Toggle menu"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={mobileOpen ? "close" : "open"}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {mobileOpen ? (
                    <X className="w-5 h-5" />
                  ) : (
                    <Menu className="w-5 h-5" />
                  )}
                </motion.div>
              </AnimatePresence>
            </button>
          </div>
        </div>
      </nav>

      {/* ── Mobile menu ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="lg:hidden overflow-hidden backdrop-blur-2xl bg-white/95 dark:bg-black/95 border-b border-neutral-200/60 dark:border-white/5"
          >
            <div className="px-6 py-5 flex flex-col gap-1">
              {navLinks.map((link, i) => {
                const isActive =
                  activeSection === link.href.replace("#", "");
                return (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-3 py-3 px-3 rounded-xl text-[15px] font-medium transition-colors ${
                      isActive
                        ? "bg-primary/10 text-primary"
                        : "text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-white/5"
                    }`}
                  >
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    )}
                    {link.name}
                  </motion.a>
                );
              })}

              {/* Mobile Apps Section */}
              <div className="mt-3 pt-3 border-t border-neutral-200/60 dark:border-white/5">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-neutral-400 px-3 mb-2">Business Apps</p>
                <Link
                  href="/apps/battery"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 py-3 px-3 rounded-xl text-[15px] font-medium text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-white/5 transition-colors"
                >
                  <Battery className="w-4 h-4 text-blue-500" />
                  Battery Analytics
                </Link>
                <Link
                  href="/apps/solar"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 py-3 px-3 rounded-xl text-[15px] font-medium text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-white/5 transition-colors"
                >
                  <SunIcon className="w-4 h-4 text-yellow-500" />
                  Solar Dashboard
                </Link>
              </div>

              <div className="mt-3 pt-3 border-t border-neutral-200/60 dark:border-white/5 space-y-3">
                <div className="flex items-center gap-4 text-xs text-neutral-500 dark:text-neutral-400">
                  <a
                    href="tel:+914224972301"
                    className="flex items-center gap-1.5 hover:text-primary transition-colors"
                  >
                    <Phone className="w-3 h-3" />
                    +91 422 4972301
                  </a>
                  <a
                    href="mailto:globeautomation@gmail.com"
                    className="flex items-center gap-1.5 hover:text-primary transition-colors"
                  >
                    <Mail className="w-3 h-3" />
                    Email
                  </a>
                </div>
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="block px-6 py-3.5 bg-primary text-white text-center font-semibold rounded-xl hover:bg-primary-light transition-colors"
                >
                  Get Free Consultation
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
