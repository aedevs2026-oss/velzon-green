"use client";

import Link from "next/link";
import { NAV_LINKS } from "@/lib/constants";
import { Button } from "@/components/ui/Button";

export function MobileNav({ open, onClose, pathname }) {
  if (!open) return null;

  return (
    <div
      id="mobile-nav"
      className="border-t border-gold/20 bg-green lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
    >
      <nav className="flex flex-col gap-1 px-4 py-4">
        {NAV_LINKS.map((link) => {
          const active =
            link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              className={`rounded-md px-3 py-3 text-base font-medium ${
                active
                  ? "bg-green-mid text-gold-light"
                  : "text-ivory/85 hover:bg-green-mid/60 hover:text-gold-light"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
        <div className="mt-3 flex flex-col gap-2 border-t border-gold/15 pt-4">
          <Button href="/contact" variant="gold" onClick={onClose}>
            Get a Quote
          </Button>
        </div>
      </nav>
    </div>
  );
}
