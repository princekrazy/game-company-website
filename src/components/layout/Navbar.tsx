"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav
      className="
        fixed top-0
        w-full
        z-50
        bg-white/80
        backdrop-blur-md
        border-b
      "
    >
      <div
        className="
          max-w-7xl
          mx-auto
          px-6
          py-4
          grid
          grid-cols-3
          items-center
        "
      >
        {/* Left section */}
        <div>
          <Link
            href="/"
            className="
      font-bold
      text-xl
      text-[#1234E3]
    "
          >
            Global Origin
          </Link>
        </div>

        {/* Center Logo */}
        <div className="flex justify-center">
          <Link href="/">
            <Image
              src="/global_origin.avif"
              alt="Livin America Logo"
              width={140}
              height={50}
              className="object-contain"
            />
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div
          className="
            hidden
            md:flex
            justify-end
            gap-8
            items-center
          "
        >
          <Link href="/">Home</Link>

          <Link href="/staff">Staff</Link>

          <Link href="/careers">Careers</Link>

          <Link href="/insiders">Insiders</Link>

          <Link href="/download">
            <button
              className="
                bg-[#1234E3]
                text-white
                px-5
                py-2
                rounded-full
              "
            >
              Download
            </button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="
            md:hidden
            text-2xl
            justify-self-end
          "
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div
          className="
            md:hidden
            px-6
            pb-6
            flex
            flex-col
            gap-5
            bg-white
          "
        >
          <Link href="/">Home</Link>

          <Link href="/staff">Staff</Link>

          <Link href="/careers">Careers</Link>

          <Link href="/insiders">Insiders</Link>

          <Link href="/download">Download</Link>
        </div>
      )}
    </nav>
  );
}
