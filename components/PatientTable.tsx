"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Table } from "@/components/ui/table";
import { LoadingState } from "@/components/LoadingState";
import SearchBar from "@/components/SearchBar";
import Pagination from "@/components/Pagination";
import { usePatients } from "@/hooks/usePatients";
import { Patient } from "@/types";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function PatientTable() {
  const { patients } = usePatients();
  const [filtered, setFiltered] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortOption, setSortOption] = useState("nama-asc");
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 5;

  // Loading simulasi
  useEffect(() => {
    const timer = setTimeout(() => {
      setFiltered(patients);
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [patients]);

  // Search
  const handleSearch = (query: string) => {
    if (!query) {
      setFiltered(patients);
    } else {
      const lower = query.toLowerCase();
      const result = patients.filter((p) => p.nama.toLowerCase().includes(lower) || p.nik.toLowerCase().includes(lower));
      setFiltered(result);
      setCurrentPage(1);
    }
  };

  // Sort logic berdasarkan dropdown
  const handleSortChange = (value: string) => {
    setSortOption(value);
    const [field, order] = value.split("-");

    const sorted = [...filtered].sort((a, b) => {
      if (field === "nama") {
        return order === "asc" ? a.nama.localeCompare(b.nama) : b.nama.localeCompare(a.nama);
      } else {
        return order === "asc" ? a.tanggalMasuk.localeCompare(b.tanggalMasuk) : b.tanggalMasuk.localeCompare(a.tanggalMasuk);
      }
    });

    setFiltered(sorted);
  };

  // Pagination logic
  const totalPages = Math.ceil(filtered.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const currentData = filtered.slice(startIndex, startIndex + pageSize);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  if (loading) return <LoadingState message="Memuat data pasien..." />;

  return (
    <Card className="p-4 space-y-4">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <h2 className="text-xl font-semibold">Daftar Pasien Aktif</h2>

        <Select onValueChange={handleSortChange} defaultValue={sortOption}>
          <SelectTrigger className="w-[220px]">
            <SelectValue placeholder="Urutkan berdasarkan" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="nama-asc">Nama (A → Z)</SelectItem>
            <SelectItem value="nama-desc">Nama (Z → A)</SelectItem>
            <SelectItem value="tanggalMasuk-asc">Tanggal Masuk (Terlama)</SelectItem>
            <SelectItem value="tanggalMasuk-desc">Tanggal Masuk (Terbaru)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <SearchBar onSearch={handleSearch} />

      {filtered.length === 0 ? (
        <LoadingState message="Tidak ada pasien yang cocok dengan pencarian." />
      ) : (
        <>
          <Table>
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="text-left py-2 px-3">Nama</th>
                <th className="text-left py-2 px-3">NIK</th>
                <th className="text-left py-2 px-3">Diagnosa</th>
                <th className="text-left py-2 px-3">Tanggal Masuk</th>
                <th className="text-left py-2 px-3">Dokter</th>
                <th className="text-left py-2 px-3">Ruangan</th>
              </tr>
            </thead>
            <tbody>
              {currentData.map((p) => (
                <tr key={p.id} className="border-b hover:bg-gray-50">
                  <td className="py-2 px-3">{p.nama}</td>
                  <td className="py-2 px-3">{p.nik}</td>
                  <td className="py-2 px-3">{p.diagnosa}</td>
                  <td className="py-2 px-3">{p.tanggalMasuk}</td>
                  <td className="py-2 px-3">{p.dokter}</td>
                  <td className="py-2 px-3">{p.ruangan}</td>
                </tr>
              ))}
            </tbody>
          </Table>

          <Pagination currentPage={currentPage} totalPages={totalPages} onChangePage={handlePageChange} />
        </>
      )}
    </Card>
  );
}
