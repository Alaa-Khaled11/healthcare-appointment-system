export interface MedicalRecord {
  id?: string;
  patientId: string;
  doctorId: string;
  appointmentId: string;
  prescriptionId?: string;
  diagnosis: string;
  notes: string;
  date: string;
}