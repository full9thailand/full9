"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Phone, ExternalLink } from "lucide-react";

const navItems = [
  { label: "หน้าแรก", href: "/" },
  { label: "เกี่ยวกับเรา", href: "/about" },
  { label: "ธุรกิจของเรา", href: "/#businesses" },
  { label: "ข่าวสาร", href: "/news" },
  { label: "นักลงทุนสัมพันธ์", href: "/investor" },
  { label: "สมัครงาน", href: "/careers" },
  { label: "สาขา", href: "/stores" },
  { label: "ติดต่อเรา", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="bg-primary text-white text-sm py-1.5">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <a href="tel:089-529-1000" className="flex items-center gap-1 hover:text-secondary">
              <Phone size={12} /> 089-529-1000
            </a>
            <span className="hidden sm:inline text-white/60">|</span>
            <a href="tel:084-328-1222" className="hidden sm:flex items-center gap-1 hover:text-secondary">
              <Phone size={12} /> 084-328-1222
            </a>
          </div>
          <a
            href="https://www.twzstore.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 hover:text-secondary"
          >
            ร้านค้าออนไลน์ <ExternalLink size={12} />
          </a>
        </div>
      </div>

      <nav className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 gradient-primary rounded-lg flex items-center justify-center text-white font-bold text-lg">
            T
          </div>
          <div>
            <span className="text-primary font-bold text-xl tracking-tight">TWZ</span>
            <span className="hidden sm:block text-xs text-gray-500">Corporation PCL.</span>
          </div>
        </Link>

        <div className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-3 py-2 text-sm text-gray-700 hover:text-primary hover:bg-primary/5 rounded-lg transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <button
          className="lg:hidden p-2 text-gray-700"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div className="lg:hidden border-t bg-white">
          <div className="max-w-7xl mx-auto px-4 py-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block px-3 py-3 text-gray-700 hover:text-primary hover:bg-primary/5 rounded-lg transition-colors"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
