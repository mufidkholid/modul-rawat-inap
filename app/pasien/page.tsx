import Link from "next/link";
import Container from "@/components/layout/Container";
import PatientTable from "@/components/PatientTable";
import { Button } from "@/components/ui/button";

export default function PatientPage() {
  return (
    <Container>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Daftar Pasien Rawat Inap</h1>
          <Link href="/pasien/new">
            <Button>+ Tambah Pasien</Button>
          </Link>
        </div>

        <PatientTable />
      </div>
    </Container>
  );
}
