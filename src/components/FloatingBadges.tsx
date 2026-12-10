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
  phonePos: string; // position on phones
  pos: string; // position on wide screens (1280px and up)
  // Optional: path to an official logo you downloaded, e.g. "/logos/mpesa.png"
  logo?: string;
};

const badges: Badge[] = [
  {
    label: "M-Pesa",
    sub: "STK Push payments",
    Icon: LuWallet,
    tint: "#2E9E4F",
    phonePos: "left-2 top-[385px]",
    pos: "xl:left-[calc(50%-540px)] xl:top-[430px]",
  },
  {
    label: "SMS alerts",
    sub: "Africa's Talking",
    Icon: LuMessageSquare,
    tint: "#2563EB",
    phonePos: "left-2 top-[525px]",
    pos: "xl:left-[calc(50%-520px)] xl:top-[650px]",
  },
  {
    label: "Safaricom",
    sub: "Daraja API",
    Icon: LuSmartphoneNfc,
    tint: "#2E9E4F",
    phonePos: "right-2 top-[425px]",
    pos: "xl:right-auto xl:left-[calc(50%+330px)] xl:top-[400px]",
  },
  {
    label: "Next.js",
    sub: "Fast, modern web",
    Icon: SiNextdotjs,
    tint: "#121212",
    phonePos: "right-2 top-[585px]",
    pos: "xl:right-auto xl:left-[calc(50%+300px)] xl:top-[650px]",
  },
];

function BadgeContent({ badge }: { badge: Badge }) {
  const { label, sub, Icon, tint, logo } = badge;
  return (
    <>
      <span
        className="flex h-8 w-8 items-center justify-center rounded-full xl:h-10 xl:w-10"
        style={{ backgroundColor: `${tint}1A` }}
      >
        {logo ? (
          <Image src={logo} alt="" width={26} height={26} className="h-5 w-5 xl:h-[26px] xl:w-[26px]" />
        ) : (
          <Icon aria-hidden="true" size={20} color={tint} className="h-[17px] w-[17px] xl:h-5 xl:w-5" />
        )}
      </span>
      <span className="leading-tight">
        <span className="block text-[13px] font-semibold xl:text-[15px]">{label}</span>
        <span className="hidden text-xs text-muted xl:block">{sub}</span>
      </span>
    </>
  );
}

// Phones: small badges around the photo. Wide screens (1280px and up): larger badges.
// Tablets in between keep the hero uncluttered.
export default function FloatingBadges() {
  return (
    <>
      {badges.map((badge, i) => (
        <motion.div
          key={badge.label}
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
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
          className={`absolute z-[4] flex select-none items-center gap-2 rounded-full bg-white py-1.5 pl-1.5 pr-3 shadow-[0_8px_24px_rgba(0,0,0,0.12)] md:hidden xl:flex xl:gap-3 xl:py-2.5 xl:pl-2.5 xl:pr-5 xl:shadow-[0_10px_30px_rgba(0,0,0,0.12)] ${badge.phonePos} ${badge.pos}`}
        >
          <BadgeContent badge={badge} />
        </motion.div>
      ))}
    </>
  );
}