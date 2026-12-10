"use client";

import Image from "next/image";
import { SiTypescript, SiReact, SiNodedotjs, SiPostgresql } from "react-icons/si";
import type { IconType } from "react-icons";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import FloatingBadges from "./FloatingBadges";
import MenuButton from "./MenuButton";

// When you have a background-removed PNG, save it as public/boaz-cutout.png
// and change these two lines to: "/boaz-cutout.png" and true
const PHOTO = "/boaz.jpg";
const IS_CUTOUT = false;

const stack: { name: string; Icon: IconType; color: string }[] = [
  { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
  { name: "React", Icon: SiReact, color: "#61DAFB" },
  { name: "Node.js", Icon: SiNodedotjs, color: "#5FA04E" },
  { name: "PostgreSQL", Icon: SiPostgresql, color: "#336791" },
];

const mask =
  "radial-gradient(ellipse 50% 54% at 50% 48%, #000 58%, transparent 100%)";
const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const rise = (delay: number, distance = 28) => ({
  initial: { opacity: 0, y: distance },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease },
});

const button =
  "transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.97]";

function StackLogos({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex shrink-0">
      {stack.map(({ name, Icon, color }, i) => (
        <span
          key={name}
          title={name}
          className={`flex items-center justify-center rounded-full border-2 border-bg bg-white ${
            compact ? "h-[38px] w-[38px]" : "h-[46px] w-[46px]"
          } ${i > 0 ? "-ml-3" : ""}`}
        >
          <Icon aria-hidden="true" size={compact ? 18 : 22} color={color} />
        </span>
      ))}
    </div>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 90, damping: 18 });
  const sy = useSpring(my, { stiffness: 90, damping: 18 });
  const photoX = useTransform(sx, [-1, 1], [-14, 14]);
  const photoY = useTransform(sy, [-1, 1], [-8, 8]);
  const nameX = useTransform(sx, [-1, 1], [10, -10]);
  const titleX = useTransform(sx, [-1, 1], [-24, 24]);

  function onMove(e: React.PointerEvent<HTMLElement>) {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 2);
    my.set(((e.clientY - r.top) / r.height - 0.5) * 2);
  }

  function onLeave() {
    mx.set(0);
    my.set(0);
  }

  return (
    <header
      id="home"
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="relative h-[980px] overflow-hidden md:h-[940px]"
      style={{
        background:
          "radial-gradient(ellipse 52% 66% at 50% 64%, var(--accent) 0%, color-mix(in srgb, var(--accent) 33%, transparent) 38%, transparent 72%), #F6EBE0",
      }}
    >
      {/* Dot grid and glow behind the photo */}
      <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 z-0" />
      <div
        aria-hidden="true"
        className="glow pointer-events-none absolute left-1/2 top-[330px] z-0 h-[360px] w-[360px] -translate-x-1/2 rounded-full bg-accent/40 blur-[70px] md:h-[520px] md:w-[520px] md:blur-[90px]"
      />

      {/* Top bar */}
      <motion.div
        {...rise(0.1, -16)}
        className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-5 py-5 md:px-14 md:py-7"
      >
        <a href="#home" className="flex items-center gap-2.5 text-lg font-semibold md:text-xl">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-base font-extrabold text-bg md:h-9 md:w-9">
            B
          </span>
          boaz.ndubi
        </a>

        <div className="hidden items-center gap-3.5 font-mono text-xs uppercase tracking-[0.08em] lg:flex">
          <span className="block h-3 w-3 animate-pulse bg-accent" />
          <span>Available for new projects</span>
          <span className="text-muted">Nairobi GMT+3</span>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className={`rounded-full bg-ink px-4 py-2.5 text-sm font-medium text-bg md:px-6 md:py-3.5 md:text-base ${button}`}
          >
            Let&apos;s Connect &#8599;
          </a>
          <MenuButton
            className={`flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full bg-white md:h-12 md:w-12 ${button}`}
          />
        </div>
      </motion.div>

      {/* Role pill */}
      <motion.div
        {...rise(0.25, 16)}
        className="absolute inset-x-0 top-[84px] z-[5] flex justify-center md:top-[112px]"
      >
        <div className="flex items-center gap-2.5 rounded-full bg-white px-4 py-2 text-[13px] md:px-5 md:py-2.5 md:text-[15px]">
          <span className="block h-2 w-2 bg-accent" />
          Independent developer
          <span className="text-muted">&#183;</span>
          Based in Kenya
        </div>
      </motion.div>

      {/* Title (behind the photo) */}
      <motion.h2
        aria-label="Full-Stack Developer"
        {...rise(0.35, 40)}
        style={{ x: titleX }}
        className="absolute inset-x-0 top-[294px] z-[1] flex justify-center gap-[22vw] text-[clamp(28px,7vw,100px)] font-light leading-none tracking-[-0.03em] text-muted md:top-[350px]"
      >
        <span>Full-Stack</span>
        <span>Developer</span>
      </motion.h2>

      {/* Photo */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.2, ease }}
        className="absolute left-1/2 top-[300px] z-[2] -translate-x-1/2 md:top-[290px]"
      >
        <motion.div
          className="relative h-[390px] w-[390px] md:h-[660px] md:w-[660px]"
          style={{
            x: photoX,
            y: photoY,
            ...(IS_CUTOUT ? {} : { WebkitMaskImage: mask, maskImage: mask }),
          }}
        >
          <Image
            src={PHOTO}
            alt="Portrait of Boaz in a navy suit"
            fill
            priority
            sizes="(min-width: 768px) 660px, 390px"
            className={IS_CUTOUT ? "object-contain object-bottom" : "object-cover"}
          />
        </motion.div>
      </motion.div>

      {/* Name (in front of the photo) */}
      <motion.h1
        {...rise(0.45, 60)}
        style={{ x: nameX }}
        className="absolute inset-x-0 top-[126px] z-[3] text-center text-[clamp(84px,11.7vw,168px)] font-extrabold leading-[0.95] tracking-[-0.04em] md:top-[172px] md:leading-none"
      >
        <span className="block md:inline">Boaz</span>{" "}
        <span className="block md:inline">Ndubi</span>
      </motion.h1>

      {/* Hi bubble */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 15, delay: 1.2 }}
        className="absolute left-1/2 top-[480px] z-[4] ml-[60px] flex origin-bottom-left items-center gap-2 rounded-lg bg-ink px-3 py-1.5 text-[13px] font-semibold text-white md:top-[560px] md:ml-[150px] md:rounded-[10px] md:px-3.5 md:py-2 md:text-[15px]"
      >
        <span className="block h-2 w-2 bg-accent" />
        Hi!
      </motion.div>

      {/* Floating badges (phones and wide screens) */}
      <FloatingBadges />

      {/* Left side (desktop) */}
      <motion.div
        {...rise(0.9)}
        className="absolute left-14 top-[520px] z-[4] hidden items-center gap-2.5 rounded-full bg-white px-[22px] py-3.5 md:flex"
      >
        <span className="block h-2.5 w-2.5 bg-accent" />
        Open to full-time roles
      </motion.div>

      <motion.div
        {...rise(0.95)}
        className="absolute left-14 top-[738px] z-[4] hidden w-[420px] items-center gap-4 lg:flex"
      >
        <StackLogos />
        <p className="text-[15px] leading-snug">
          <b className="font-semibold">TypeScript, React, Node, Postgres.</b>
          <br />
          <span className="text-muted">M-Pesa payments and SMS built in.</span>
        </p>
      </motion.div>

      {/* Intro text (desktop) */}
      <motion.p
        {...rise(0.9)}
        className="absolute right-14 top-[500px] z-[4] hidden w-[300px] text-[19px] leading-normal md:block"
      >
        I build full-stack web systems for Kenyan businesses: online stores,
        admin dashboards and M-Pesa payments.
      </motion.p>

      <motion.a
        {...rise(1)}
        href="#work"
        className={`absolute right-14 top-[720px] z-[4] hidden rounded-full bg-ink px-7 py-4 font-medium text-bg md:block ${button}`}
      >
        View my work &#8599;
      </motion.a>

      {/* Phone: the same content as the desktop sides, stacked under the photo */}
      <motion.div {...rise(0.9)} className="absolute inset-x-5 top-[704px] z-[4] md:hidden">
        <p className="text-base leading-snug">
          I build full-stack web systems for Kenyan businesses: online stores,
          admin dashboards and M-Pesa payments.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <span className="flex items-center gap-2.5 rounded-full bg-white px-4 py-2.5 text-sm">
            <span className="block h-2 w-2 bg-accent" />
            Open to full-time roles
          </span>
          <a
            href="#work"
            className={`rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-bg ${button}`}
          >
            View my work &#8599;
          </a>
        </div>
        <div className="mt-5 flex items-center gap-3">
          <StackLogos compact />
          <p className="text-[13px] leading-snug">
            <b className="font-semibold">TypeScript, React, Node, Postgres.</b>
            <br />
            <span className="text-muted">M-Pesa payments and SMS built in.</span>
          </p>
        </div>
      </motion.div>

      {/* Small label */}
      <motion.div
        {...rise(1.1, 0)}
        className="absolute bottom-10 right-14 z-[4] hidden font-mono text-[11px] tracking-[0.12em] md:block"
      >
        PORTFOLIO 2026
      </motion.div>
    </header>
  );
}