"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const patientSchema = z.object({
  nama: z.string().min(1, "Nama wajib diisi"),
  nik: z.string().length(16, "NIK harus 16 digit"),
  diagnosa: z.string().min(1, "Diagnosa wajib diisi"),
  tanggalMasuk: z.string().min(1, "Tanggal wajib diisi"),
  dokter: z.string().min(1, "Dokter wajib diisi"),
  ruangan: z.string().min(1, "Ruangan wajib diisi"),
});

type PatientFormValues = z.infer<typeof patientSchema>;

export default function PatientForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<PatientFormValues>({
    resolver: zodResolver(patientSchema),
  });

  const onSubmit = async (values: PatientFormValues) => {
    console.log(values);
    alert("Data pasien berhasil disimpan!");
    reset();
  };

  return (
    <Card className="max-w-xl mx-auto p-6 space-y-4">
      <h2 className="text-xl font-semibold text-center">Formulir Pasien Masuk</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <div>
          <Input {...register("nama")} placeholder="Nama" />
          {errors.nama && <p className="text-sm text-red-500">{errors.nama.message}</p>}
        </div>

        <div>
          <Input {...register("nik")} placeholder="NIK (16 digit)" />
          {errors.nik && <p className="text-sm text-red-500">{errors.nik.message}</p>}
        </div>

        <div>
          <Input {...register("diagnosa")} placeholder="Diagnosa Masuk" />
          {errors.diagnosa && <p className="text-sm text-red-500">{errors.diagnosa.message}</p>}
        </div>

        <div>
          <Input {...register("tanggalMasuk")} type="date" />
          {errors.tanggalMasuk && <p className="text-sm text-red-500">{errors.tanggalMasuk.message}</p>}
        </div>

        <div>
          <Input {...register("dokter")} placeholder="Dokter Penanggung Jawab" />
          {errors.dokter && <p className="text-sm text-red-500">{errors.dokter.message}</p>}
        </div>

        <div>
          <Input {...register("ruangan")} placeholder="Ruangan" />
          {errors.ruangan && <p className="text-sm text-red-500">{errors.ruangan.message}</p>}
        </div>

        <Button type="submit" disabled={isSubmitting} className="w-full">
          {isSubmitting ? "Menyimpan..." : "Simpan"}
        </Button>
      </form>
    </Card>
  );
}
