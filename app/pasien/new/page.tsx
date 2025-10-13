"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { usePatients } from "@/hooks/usePatients";

interface PatientFormData {
  nama: string;
  nik: number | "";
  diagnosa: string;
  tanggalMasuk: string;
  dokter: string;
  ruangan: string;
}

export default function NewPatientPage() {
  const [form, setForm] = useState<PatientFormData>({
    nama: "",
    nik: "",
    diagnosa: "",
    tanggalMasuk: "",
    dokter: "",
    ruangan: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const router = useRouter();
  const { addPatient } = usePatients();

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.nama.trim()) newErrors.nama = "Nama wajib diisi";
    if (form.nik === "") newErrors.nik = "NIK wajib diisi";
    else if (String(form.nik).length !== 16) newErrors.nik = "NIK harus 16 digit angka";
    if (!form.diagnosa.trim()) newErrors.diagnosa = "Diagnosa wajib diisi";
    if (!form.tanggalMasuk) newErrors.tanggalMasuk = "Tanggal masuk wajib diisi";
    if (!form.dokter.trim()) newErrors.dokter = "Dokter wajib diisi";
    if (!form.ruangan.trim()) newErrors.ruangan = "Ruangan wajib diisi";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    if (name === "nik") {
      const numericValue = value.replace(/\D/g, ""); // hapus karakter non-angka
      setForm((prev) => ({ ...prev, nik: numericValue === "" ? "" : Number(numericValue) }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setTimeout(() => {
      addPatient({
        ...form,
        nik: String(form.nik),
      });

      setLoading(false);
      setSuccess(true);
      setForm({
        nama: "",
        nik: "",
        diagnosa: "",
        tanggalMasuk: "",
        dokter: "",
        ruangan: "",
      });

      setTimeout(() => router.push("/pasien"), 1000);
    }, 800);
  };

  return (
    <div className="max-w-xl mx-auto mt-10">
      <Card className="p-6">
        <h1 className="text-2xl font-semibold mb-4">Formulir Pasien Masuk</h1>

        {success && <div className="mb-4 p-3 bg-green-100 text-green-700 rounded-md">✅ Pasien berhasil ditambahkan! Mengalihkan ke daftar...</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Nama</label>
            <Input name="nama" value={form.nama} onChange={handleChange} placeholder="Nama pasien" />
            {errors.nama && <p className="text-red-500 text-sm">{errors.nama}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">NIK</label>
            <Input name="nik" value={form.nik} onChange={handleChange} placeholder="16 digit NIK" inputMode="numeric" maxLength={16} />
            {errors.nik && <p className="text-red-500 text-sm">{errors.nik}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Diagnosa Masuk</label>
            <Input name="diagnosa" value={form.diagnosa} onChange={handleChange} placeholder="Diagnosa awal" />
            {errors.diagnosa && <p className="text-red-500 text-sm">{errors.diagnosa}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Tanggal Masuk</label>
            <Input type="date" name="tanggalMasuk" value={form.tanggalMasuk} onChange={handleChange} />
            {errors.tanggalMasuk && <p className="text-red-500 text-sm">{errors.tanggalMasuk}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Dokter Penanggung Jawab</label>
            <Input name="dokter" value={form.dokter} onChange={handleChange} placeholder="Nama dokter" />
            {errors.dokter && <p className="text-red-500 text-sm">{errors.dokter}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Ruangan</label>
            <Input name="ruangan" value={form.ruangan} onChange={handleChange} placeholder="Contoh: 301-B" />
            {errors.ruangan && <p className="text-red-500 text-sm">{errors.ruangan}</p>}
          </div>

          <Button type="submit" className="w-full mt-4" disabled={loading}>
            {loading ? "Menyimpan..." : "Simpan Pasien"}
          </Button>
        </form>
      </Card>
    </div>
  );
}
