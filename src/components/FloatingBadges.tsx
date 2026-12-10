"use client";

import Image from "next/image";
import { motion } from "motion/react";
import type { IconType } from "react-icons";
import { LuWallet, LuSmartphoneNfc, LuMessageSquare } from "react-icons/lu";
import { SiNextdotjs } from "react-icons/si";

type Badge = {
  label: string;
  sub: string;
  Icon: IconType;
  tint: string;
  pos: string;
  // Optional: path to an official logo you downloaded, e.g. "/logos/mpesa.png"
  logo?: string;
};

const badges: Badge[] = [
  {
    label: "M-Pesa",
    sub: "STK Push payments",
    Icon: LuWallet,
    tint: "#2E9E4F",
    pos: "left-[calc(50%-540px)] top-[430px]",
  },
  {
    label: "SMS alerts",
    sub: "Africa's Talking",
    Icon: LuMessageSquare,
    tint: "#2563EB",
    pos: "left-[calc(50%-520px)] top-[650px]",
  },
  {
    label: "Safaricom",
    sub: "Daraja API",
    Icon: LuSmartphoneNfc,
    tint: "#2E9E4F",
    pos: "left-[calc(50%+330px)] top-[400px]",
  },
  {
    label: "Next.js",
    sub: "Fast, modern web",
    Icon: SiNextdotjs,
    tint: "#121212",
    pos: "left-[calc(50%+300px)] top-[650px]",
  },
];

const shadow = "shadow-[0_10px_30px_rgba(0,0,0,0.12)]";
const edgeFade = "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)";

function BadgeContent({ badge, small = false }: { badge: Badge; small?: boolean }) {
  const { label, sub, Icon, tint, logo } = badge;
  return (
    <>
      <span
        className={`flex items-center justify-center rounded-full ${
          small ? "h-9 w-9" : "h-10 w-10"
        }`}
        style={{ backgroundColor: `${tint}1A` }}
      >
        {logo ? (
          <Image src={logo} alt="" width={26} height={26} />
        ) : (
          <Icon aria-hidden="true" size={small ? 18 : 20} color={tint} />
        )}
      </span>
      <span className="leading-tight">
        <span className="block text-[15px] font-semibold">{label}</span>
        <span className="block text-xs text-muted">{sub}</span>
      </span>
    </>
  );
}

// Wide screens (1280px and up): badges float around the photo.
export default function FloatingBadges() {
  return (
    <>
      {badges.map((badge, i) => (
        <motion.div
          key={badge.label}
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1, y: [0, -12, 0] }}
          whileHover={{ scale: 1.06 }}
          transition={{
            opacity: { duration: 0.6, delay: 1.3 + i * 0.15 },
            scale: { type: "spring", stiffness: 260, damping: 16, delay: 1.3 + i * 0.15 },
            y: {
              duration: 4.5 + i * 0.7,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1.6 + i * 0.3,
            },
          }}
          className={`absolute z-[4] hidden select-none items-center gap-3 rounded-full bg-white py-2.5 pl-2.5 pr-5 xl:flex ${shadow} ${badge.pos}`}
        >
          <BadgeContent badge={badge} />
        </motion.div>
      ))}
    </>
  );
}

// Phones and tablets (under 1280px): the same badges in a slow scrolling strip.
export function BadgeStrip() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 1.1 }}
      className="marquee absolute inset-x-0 bottom-[160px] z-[4] overflow-hidden py-3 md:bottom-[86px] xl:hidden"
      style={{ WebkitMaskImage: edgeFade, maskImage: edgeFade }}
    >
      <div className="marquee-track flex w-max">
        {[0, 1].map((copy) => (
          <div key={copy} aria-hidden={copy === 1} className="flex gap-3 pr-3">
            {badges.map((badge) => (
              <div
                key={badge.label}
                className={`flex select-none items-center gap-2.5 rounded-full bg-white py-2 pl-2 pr-4 ${shadow}`}
              >
                <BadgeContent badge={badge} small />
              </div>
            ))}
          </div>
        ))}
      </div>
    </motion.div>
  );
}