"use client";

import Link from "next/link";
import { navigation } from "./navigation";
import Container from "../layout/Container";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800 bg-black/70 backdrop-blur-xl">
      <Container className="flex h-20 items-center justify-between">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          Ravindu.
        </Link>

        <nav className="hidden gap-8 md:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-zinc-400 transition hover:text-white"
            >
              {item.title}
            </Link>
          ))}
        </nav>
      </Container>
    </header>
  );
}
