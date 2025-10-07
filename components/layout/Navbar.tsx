"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserCircle2, Stethoscope } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();

  const navItems = [
    { href: "/pasien", label: "Daftar Pasien" },
    { href: "/pasien/new", label: "Tambah Pasien" },
  ];

  return (
    <nav className="bg-white/90 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-6xl mx-auto px-6 py-3 flex justify-between items-center">

        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-blue-100 p-2 rounded-full group-hover:bg-blue-200 transition-colors">
            <Stethoscope className="w-5 h-5 text-blue-600" />
          </div>
          <span className="text-lg font-semibold text-gray-800 group-hover:text-blue-600 transition">Rawat Inap</span>
        </Link>

        <div className="hidden sm:flex gap-6">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link key={item.href} href={item.href} className={`text-sm font-medium transition-colors pb-1 ${isActive ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-600 hover:text-blue-500"}`}>
                {item.label}
              </Link>
            );
          })}
        </div>

        <button type="button" className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition">
          <UserCircle2 className="w-6 h-6" />
        </button>
      </div>
    </nav>
  );
}
