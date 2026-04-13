import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';
import { MedicalRecordService } from '../../../core/services/medical-record.service';
import { PrescriptionService } from '../../../core/services/prescription.service';
import { MedicalRecord } from '../../../core/models/medical-record.model';
import { Prescription } from '../../../core/models/prescription.model';
import { DateFormatPipe } from '../../../shared/pipes/date-format.pipe';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner';

@Component({
  selector: 'app-patient-medical-records',
  standalone: true,
  imports: [CommonModule, DateFormatPipe, LoadingSpinnerComponent],
  templateUrl: './medical-records.html',
  styleUrls: ['./medical-records.css']
})
export class PatientMedicalRecordsComponent implements OnInit {
  private authService = inject(AuthService);
  private recordService = inject(MedicalRecordService);
  private prescriptionService = inject(PrescriptionService);

  records: MedicalRecord[] = [];
  prescriptions: Prescription[] = [];
  isLoading = true;
  activeTab = 'records';

  ngOnInit(): void {
    const patientId = this.authService.getCurrentUser()?.id;
    if (!patientId) return;

    this.recordService.getPatientRecords(patientId).subscribe({
      next: (res) => { this.records = res; this.isLoading = false; },
      error: () => this.isLoading = false
    });

    this.prescriptionService.getPatientPrescriptions(patientId).subscribe({
      next: (res) => this.prescriptions = res
    });
  }

  getPrescriptionForRecord(prescriptionId?: string): Prescription | undefined {
    return this.prescriptions.find(p => p.id === prescriptionId);
  }
}