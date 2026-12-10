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

export default function FloatingBadges() {
  return (
    <>
      {badges.map(({ label, sub, Icon, tint, pos, logo }, i) => (
        <motion.div
          key={label}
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
          className={`absolute z-[4] hidden select-none items-center gap-3 rounded-full bg-white py-2.5 pl-2.5 pr-5 shadow-[0_10px_30px_rgba(0,0,0,0.12)] xl:flex ${pos}`}
        >
          <span
            className="flex h-10 w-10 items-center justify-center rounded-full"
            style={{ backgroundColor: `${tint}1A` }}
          >
            {logo ? (
              <Image src={logo} alt="" width={26} height={26} />
            ) : (
              <Icon aria-hidden="true" size={20} color={tint} />
            )}
          </span>
          <span className="leading-tight">
            <span className="block text-[15px] font-semibold">{label}</span>
            <span className="block text-xs text-muted">{sub}</span>
          </span>
        </motion.div>
      ))}
    </>
  );
}