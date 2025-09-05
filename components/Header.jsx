"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 6);
    onScroll(); window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`sticky top-0 z-40 border-b transition-all ${scrolled ? "bg-white/95 shadow-sm backdrop-blur" : "bg-white/80 backdrop-blur"}`}>
      <div className={`container flex items-center gap-4 transition-all ${scrolled ? "h-14" : "h-16"}`}>
        <Link href="/" className="flex items-center">
          <Image src="/brand/logo.svg" alt="Home" width={24} height={24} priority />
          <span className="sr-only">Home</span>
        </Link>
        <div className="ml-auto hidden md:flex items-center gap-3">
          <span className="rounded-full border border-gray-300 px-3 py-1.5 text-sm leading-none">en</span>
          <a href="#" className="btn btn-secondary px-5 py-2 leading-none">Log in</a>
          <a href="#" className="btn btn-primary px-5 py-2.5 leading-none">Sign up</a>
        </div>
        <div className="ml-auto md:hidden flex items-center gap-2">
          <span className="rounded-full border border-gray-300 px-3 py-1.5 text-sm leading-none">en</span>
        </div>
      </div>
    </header>
  );
}
