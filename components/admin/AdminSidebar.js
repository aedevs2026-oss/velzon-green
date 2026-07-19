"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

const LINKS = [
  { href: "/admin/dashboard", label: "Dashboard" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/accessories", label: "Accessories" },
  { href: "/admin/projects", label: "Projects" },
  { href: "/admin/gallery", label: "Gallery" },
  { href: "/admin/enquiries", label: "Enquiries" },
  { href: "/admin/settings", label: "Settings" },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  async function logout() {
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
    } catch {
      // ignore if supabase not configured
    }
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <aside className="flex w-full flex-col border-b border-gold/20 bg-green-dark lg:min-h-screen lg:w-60 lg:border-b-0 lg:border-r">
      <div className="flex flex-col gap-2 border-b border-gold/15 px-4 py-4">
        <Image
          src="/velzon-green.png"
          alt=""
          width={160}
          height={70}
          className="h-12 w-auto object-contain object-left"
          unoptimized
        />
        <div>
          <p className="font-display text-sm font-semibold text-gold-light">Velzon Admin</p>
          <Link href="/" className="text-xs text-ivory/60 hover:text-gold">
            View site
          </Link>
        </div>
      </div>
      <nav className="flex flex-row gap-1 overflow-x-auto px-2 py-3 lg:flex-col lg:overflow-visible" aria-label="Admin">
        {LINKS.map((link) => {
          const active = pathname.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium ${
                active
                  ? "bg-gradient-gold text-ink"
                  : "text-ivory/80 hover:bg-green-mid hover:text-gold-light"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto border-t border-gold/15 p-3">
        <button
          type="button"
          onClick={logout}
          className="w-full rounded-md border border-gold/30 px-3 py-2 text-sm font-medium text-ivory hover:border-gold hover:text-gold-light focus-gold"
        >
          Log out
        </button>
      </div>
    </aside>
  );
}
