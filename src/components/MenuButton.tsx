"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const links = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

const socials = [
  { label: "GitHub", href: "https://github.com/Boazndubi" },
  { label: "TikTok", href: "https://www.tiktok.com/@boaz_ndubi" },
  { label: "Instagram", href: "https://www.instagram.com/boaz_ndubi" },
  { label: "YouTube", href: "https://www.youtube.com/@boaz_ndubi" },
];

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];
const subscribe = () => () => {};

export default function MenuButton({ className = "" }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const reduce = useReducedMotion();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  function close(refocus = false) {
    setOpen(false);
    if (refocus) triggerRef.current?.focus();
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const hidden = "circle(0% at 92% 5%)";
  const shown = "circle(150% at 92% 5%)";

  return (
    <>
      <button
        ref={triggerRef}
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className={className}
      >
        <span className="block h-0.5 w-[18px] bg-ink" />
        <span className="block h-0.5 w-[18px] bg-ink" />
      </button>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label="Site menu"
                className="fixed inset-0 z-[60] overflow-y-auto bg-ink text-bg"
                initial={reduce ? { opacity: 0 } : { clipPath: hidden }}
                animate={reduce ? { opacity: 1 } : { clipPath: shown }}
                exit={reduce ? { opacity: 0 } : { clipPath: hidden }}
                transition={{ duration: 0.6, ease }}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-40 -left-32 h-[480px] w-[480px] rounded-full bg-accent/30 blur-[120px]"
                />

                <div className="relative mx-auto flex min-h-full max-w-[1440px] flex-col px-5 py-5 md:px-14 md:py-7">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2.5 text-lg font-semibold md:text-xl">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-bg text-base font-extrabold text-ink md:h-9 md:w-9">
                        B
                      </span>
                      boaz.ndubi
                    </span>
                    <button
                      ref={closeRef}
                      aria-label="Close menu"
                      onClick={() => close(true)}
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-2xl leading-none text-ink transition-transform duration-200 hover:rotate-90 md:h-12 md:w-12"
                    >
                      {"\u00D7"}
                    </button>
                  </div>

                  <nav aria-label="Menu" className="my-auto py-10">
                    <ul>
                      {links.map((l, i) => (
                        <motion.li
                          key={l.href}
                          initial={{ opacity: 0, y: 40 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.6, delay: 0.2 + i * 0.07, ease }}
                        >
                          <a
                            href={l.href}
                            onClick={() => close()}
                            className="group flex items-baseline gap-4 border-b border-white/10 py-3 md:py-4"
                          >
                            <span className="font-mono text-xs tracking-[0.12em] text-bg/60">
                              0{i + 1}
                            </span>
                            <span className="text-[clamp(44px,9vw,110px)] font-extrabold leading-none tracking-[-0.04em] transition-colors duration-200 group-hover:text-accent">
                              {l.label}
                            </span>
                            <span
                              aria-hidden="true"
                              className="ml-auto text-3xl text-accent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                            >
                              {"\u2197"}
                            </span>
                          </a>
                        </motion.li>
                      ))}
                    </ul>
                  </nav>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-white/10 pt-6 text-[15px] text-bg/70"
                  >
                    <a
                      href="mailto:boazbundi1@gmail.com"
                      className="font-medium text-bg transition-colors hover:text-accent"
                    >
                      boazbundi1@gmail.com
                    </a>
                    <div className="flex flex-wrap gap-x-6 gap-y-2">
                      {socials.map((s) => (
                        <a
                          key={s.label}
                          href={s.href}
                          target="_blank"
                          rel="noreferrer"
                          className="transition-colors hover:text-accent"
                        >
                          {s.label} {"\u2197"}
                        </a>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}