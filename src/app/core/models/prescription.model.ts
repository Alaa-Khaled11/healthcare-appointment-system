export interface Medication {
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
}

export interface Prescription {
  id?: string;
  appointmentId: string;
  patientId: string;
  doctorId: string;
  medications: Medication[];
  diagnosis: string;
  notes?: string;
  createdAt: string;
}