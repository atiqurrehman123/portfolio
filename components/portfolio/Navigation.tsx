"use client";

import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Menu, X, Moon, Sun } from "lucide-react";
import { PORTFOLIO_DATA } from "./data";
import { WhatsAppIcon, buildWhatsAppUrl } from "./WhatsAppButton";

export const Navigation: React.FC = () => {
  const { navigation, sections, hero } = PORTFOLIO_DATA;

  // Filter nav links based on both link visibility and section visibility
  const navLinks = navigation.links.filter((link) => {
    if (link.href === "#about") return hero.visible;
    if (link.href === "#projects") return sections.projects.visible;
    if (link.href === "#experience") return sections.experience.visible;
    if (link.href === "#skills") return sections.skills.visible;
    if (link.href === "#testimonials") return sections.testimonials.visible;
    if (link.href === "#contact-form") return sections.contact.visible;
    return true;
  });

  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  // Thin gradient progress bar tracking read position.
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = window.localStorage.getItem("theme");
    if (stored === "light" || stored === "dark") {
      setTheme(stored);
      document.documentElement.dataset.theme = stored;
      return;
    }
    // Default to light mode if no preference is stored
    const initial = "light";
    setTheme(initial);
    document.documentElement.dataset.theme = initial;
  }, []);

  // Condense the bar once the visitor scrolls away from the top.
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll-spy: highlight whichever section is currently in view.
  useEffect(() => {
    const ids = navLinks
      .map((link) => link.href.replace("#", ""))
      .filter(Boolean);
    const targets = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveId(visible.target.id);
      },
      // Bias toward the upper-middle of the viewport so the highlight
      // changes as a section reaches reading position, not when it merely
      // pokes into view.
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.25, 0.5, 1] }
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
    // navLinks is derived from static config, so this runs once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((current) => {
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      if (typeof window !== "undefined") {
        window.localStorage.setItem("theme", next);
      }
      return next;
    });
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 z-50 w-full border-b transition-all duration-300 ${
        scrolled
          ? "glass border-[var(--border-subtle)] shadow-lg shadow-black/5"
          : "border-transparent bg-transparent"
      }`}
      aria-label="Main site header"
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`gradient-text font-mono font-extrabold tracking-tighter cursor-pointer transition-all duration-300 ${
            scrolled ? "py-3 text-xl" : "py-4 text-2xl"
          }`}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          {navigation.logo}
        </motion.button>

        {/* Desktop links   underline slides to the active section */}
        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Primary"
        >
          {navLinks.map((link, index) => {
            const isActive = activeId === link.href.replace("#", "");
            return (
              <motion.a
                key={link.name}
                href={link.href}
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.07 + 0.3, duration: 0.4 }}
                aria-current={isActive ? "page" : undefined}
                className={`nav-link group relative rounded-lg px-3.5 py-2 text-sm font-medium tracking-wide transition-colors lg:px-4 ${
                  isActive
                    ? "text-[var(--accent-2)]"
                    : "hover:text-[var(--accent-2)]"
                }`}
              >
                {link.name}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    style={{ background: "var(--brand-gradient)" }}
                    className="absolute inset-x-2 -bottom-px h-0.5 rounded-full"
                  />
                )}
                {/* Hover hint for inactive items */}
                <span className="absolute inset-x-2 -bottom-px h-0.5 origin-left scale-x-0 rounded-full bg-[var(--accent-2)]/40 transition-transform duration-300 group-hover:scale-x-100" />
              </motion.a>
            );
          })}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-2 md:flex">
          <motion.a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.65, duration: 0.3 }}
            whileHover={{ scale: 1.08, y: -1 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Chat on WhatsApp"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#25D366]/40 text-[#25D366] transition-colors hover:bg-[#25D366] hover:text-white"
          >
            <WhatsAppIcon size={17} />
          </motion.a>

          <motion.button
            type="button"
            onClick={toggleTheme}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.9 }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7, duration: 0.3 }}
            className="nav-icon flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] transition-colors hover:border-[var(--accent-2)]/60 hover:text-[var(--accent-2)]"
            aria-label={`Activate ${theme === "dark" ? "light" : "dark"} mode`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={theme}
                initial={{ rotate: -180, opacity: 0, scale: 0.5 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 180, opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.25 }}
              >
                {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
              </motion.div>
            </AnimatePresence>
          </motion.button>
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-2 md:hidden">
          <motion.a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            whileTap={{ scale: 0.9 }}
            aria-label="Chat on WhatsApp"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#25D366]/40 text-[#25D366]"
          >
            <WhatsAppIcon size={17} />
          </motion.a>

          <motion.button
            type="button"
            onClick={toggleTheme}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.9 }}
            className="nav-icon flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] transition-colors hover:border-[var(--accent-2)]/60"
            aria-label={`Activate ${theme === "dark" ? "light" : "dark"} mode`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={theme}
                initial={{ rotate: -180, opacity: 0, scale: 0.5 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 180, opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.25 }}
              >
                {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
              </motion.div>
            </AnimatePresence>
          </motion.button>

          <motion.button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            whileTap={{ scale: 0.9 }}
            className="nav-icon flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)]"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            <AnimatePresence mode="wait">
              {isOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X size={22} />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu size={22} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      {/* Reading progress   spans the full width, under the bar */}
      <motion.div
        style={{ scaleX: progress, background: "var(--brand-gradient)" }}
        className="h-0.5 w-full origin-left"
        aria-hidden="true"
      />

      {/* Mobile dropdown */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.nav
              id="mobile-menu"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="glass absolute top-full left-0 right-0 flex flex-col gap-1 border-b border-[var(--border-subtle)] p-3 shadow-2xl md:hidden"
              aria-label="Mobile primary"
            >
              {navLinks.map((link, index) => {
                const isActive = activeId === link.href.replace("#", "");
                return (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ delay: index * 0.05, duration: 0.25 }}
                    onClick={() => setIsOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                    className={`rounded-xl px-4 py-3 text-center font-medium transition-colors ${
                      isActive
                        ? "bg-[var(--accent-2)]/10 text-[var(--accent-2)]"
                        : "text-[var(--foreground)] hover:bg-[var(--foreground)]/[0.06] hover:text-[var(--accent-2)]"
                    }`}
                  >
                    {link.name}
                  </motion.a>
                );
              })}
            </motion.nav>

            <motion.button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setIsOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="md:hidden fixed inset-0 top-16 z-[-1] bg-black/30"
            />
          </>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
