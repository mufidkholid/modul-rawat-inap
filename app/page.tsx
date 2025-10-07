"use client";

import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Stethoscope, UserPlus, Users } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-white px-6 py-12">
      <div className="text-center mb-12">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Stethoscope className="w-10 h-10 text-blue-600" />
          <h1 className="text-3xl font-bold text-gray-800">Modul Rawat Inap</h1>
        </div>
        <p className="text-gray-600 max-w-md mx-auto">Sistem sederhana untuk mencatat dan mengelola data pasien rawat inap. Gunakan menu di bawah untuk mulai.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-2xl">
        <Card className="p-6 hover:shadow-lg transition">
          <div className="flex items-center gap-4">
            <Users className="w-10 h-10 text-blue-500" />
            <div>
              <h2 className="text-xl font-semibold text-gray-800">Daftar Pasien</h2>
              <p className="text-sm text-gray-600">Lihat semua pasien yang sedang dirawat.</p>
            </div>
          </div>
          <Button asChild className="w-full mt-4">
            <Link href="/pasien">Buka Daftar</Link>
          </Button>
        </Card>

        <Card className="p-6 hover:shadow-lg transition">
          <div className="flex items-center gap-4">
            <UserPlus className="w-10 h-10 text-green-500" />
            <div>
              <h2 className="text-xl font-semibold text-gray-800">Tambah Pasien</h2>
              <p className="text-sm text-gray-600">Input data pasien baru yang masuk rawat inap.</p>
            </div>
          </div>
          <Button asChild variant="outline" className="w-full mt-4">
            <Link href="/pasien/new">Isi Formulir</Link>
          </Button>
        </Card>
      </div>
      <footer className="mt-12 text-sm text-gray-500">© {new Date().getFullYear()} Rawat Inap by Mufid Kholid</footer>
    </main>
  );
}
