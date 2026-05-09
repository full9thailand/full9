"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard,
  FileText,
  Newspaper,
  Store,
  Briefcase,
  Settings,
  BarChart3,
  Menu,
  X,
  Globe,
  Phone,
} from "lucide-react";

const menuItems = [
  { label: "Dashboard", href: "/admin", icon: <LayoutDashboard size={20} /> },
  { label: "จัดการหน้าเว็บ", href: "/admin/pages", icon: <FileText size={20} /> },
  { label: "ข่าวสาร", href: "/admin/news", icon: <Newspaper size={20} /> },
  { label: "นักลงทุนสัมพันธ์", href: "/admin/investor", icon: <BarChart3 size={20} /> },
  { label: "สาขา/ร้านค้า", href: "/admin/stores", icon: <Store size={20} /> },
  { label: "สมัครงาน", href: "/admin/careers", icon: <Briefcase size={20} /> },
  { label: "ข้อมูลติดต่อ", href: "/admin/settings", icon: <Phone size={20} /> },
  { label: "ตั้งค่าทั่วไป", href: "/admin/settings#general", icon: <Settings size={20} /> },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-admin-sidebar text-white rounded-lg"
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>

      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-admin-sidebar text-white z-40 transition-transform ${
          open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="p-6 border-b border-white/10">
          <Link href="/admin" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center text-primary-dark font-bold">
              T
            </div>
            <div>
              <div className="font-bold text-lg">TWZ Admin</div>
              <div className="text-xs text-white/50">Backoffice Panel</div>
            </div>
          </Link>
        </div>

        <nav className="p-4 space-y-1">
          {menuItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition ${
                  isActive
                    ? "bg-white/10 text-secondary font-medium"
                    : "text-white/70 hover:bg-white/5 hover:text-white"
                }`}
              >
                {item.icon}
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/10">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-2 text-sm text-white/50 hover:text-white transition px-4 py-2"
          >
            <Globe size={16} />
            ดูเว็บไซต์
          </Link>
        </div>
      </aside>

      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}
    </>
  );
}
