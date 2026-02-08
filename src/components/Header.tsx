"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PAGES } from "../config/pages.config";

export function Header() {
  const path = usePathname();
  return (
    <header className="border-b border-white/10 px-6 py-4 flex items-center justify-between bg-black">
      <Link href={"/"} className="flex items-center gap-3">
        <Image src="/x.svg" alt="Twitter" width={24} height={24} priority />
      </Link>
      <nav className="flex gap-6 text-sm text-white/80">
        <Link
          className={path === PAGES.HOME ? "text-white" : "text-white/35"}
          href={PAGES.HOME}
        >
          Home
        </Link>
        <Link
          className={path === PAGES.EXPLORE ? "text-white" : "text-white/35"}
          href={PAGES.EXPLORE}
        >
          Explore
        </Link>
        <Link
          href={PAGES.SSR}
          className={path === PAGES.SSR ? "text-white" : "text-white/35"}
        >
          SSR
        </Link>
        <Link
          href={PAGES.SSG}
          className={path === PAGES.SSG ? "text-white" : "text-white/35"}
        >
          SSG
        </Link>
        <Link
          href={PAGES.ISR}
          className={path === PAGES.ISR ? "text-white" : "text-white/35"}
        >
          ISR
        </Link>
        <Link
          className={path === PAGES.EXPLORE ? "text-white" : "text-white/35"}
          href={PAGES.PROFILE_FAKE}
        >
          Profile
        </Link>
      </nav>
    </header>
  );
}
