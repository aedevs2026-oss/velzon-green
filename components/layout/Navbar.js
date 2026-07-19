"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV_LINKS } from "@/lib/constants";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MobileNav } from "@/components/layout/MobileNav";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gold/20 bg-green-dark shadow-[0_4px_24px_rgba(4,20,4,0.35)]">
      <Container className="flex h-[4.75rem] items-center justify-between gap-4 sm:h-[5.5rem]">
        <Link href="/" className="flex shrink-0 items-center rounded-sm focus-gold">
          <Image
            src="/velzon-green.png"
            alt="Velzon Trade Enterprises — Coimbatore"
            width={220}
            height={98}
            className="h-[3.5rem] w-auto object-contain object-left sm:h-[4.25rem]"
            priority
            unoptimized
          />
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-md px-3 py-2 text-sm font-medium transition focus-gold ${
                  active
                    ? "text-gold-light"
                    : "text-ivory/80 hover:text-gold-light"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <Button
            href="/contact"
            size="sm"
            variant="gold"
            className="hidden min-[380px]:inline-flex"
          >
            Get a Quote
          </Button>
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-md border border-gold/30 p-2 text-ivory lg:hidden focus-gold"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Menu</span>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.75" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.75" />
              )}
            </svg>
          </button>
        </div>
      </Container>

      <MobileNav
        open={open}
        onClose={() => setOpen(false)}
        pathname={pathname}
      />
    </header>
  );
}
