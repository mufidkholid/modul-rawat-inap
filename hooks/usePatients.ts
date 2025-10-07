"use client";

import { create } from "zustand";
import { Patient } from "@/types";
import { mockPatients } from "@/lib/data";

interface PatientStore {
  patients: Patient[];
  addPatient: (patient: Omit<Patient, "id">) => void;
}

export const usePatients = create<PatientStore>((set) => ({
  patients: [...mockPatients], // data awal
  addPatient: (patient) =>
    set((state) => ({
      patients: [
        ...state.patients,
        {
          id: String(state.patients.length + 1),
          ...patient,
        },
      ],
    })),
}));
