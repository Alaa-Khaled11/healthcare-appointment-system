import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { AppointmentService } from '../../../core/services/appointment.service';
import { MedicalRecordService } from '../../../core/services/medical-record.service';
import { PrescriptionService } from '../../../core/services/prescription.service';
import { User } from '../../../core/models/user.model';
import { Appointment } from '../../../core/models/appointment.model';
import { MedicalRecord } from '../../../core/models/medical-record.model';
import { Prescription } from '../../../core/models/prescription.model';
import { DateFormatPipe } from '../../../shared/pipes/date-format.pipe';
import { StatusBadgePipe } from '../../../shared/pipes/status-badge.pipe';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner';

@Component({
  selector: 'app-doctor-patients',
  standalone: true,
  imports: [CommonModule, RouterLink, DateFormatPipe, StatusBadgePipe, LoadingSpinnerComponent],
  templateUrl: './patients.html',
  styleUrls: ['./patients.css']
})
export class DoctorPatientsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private authService = inject(AuthService);
  private appointmentService = inject(AppointmentService);
  private recordService = inject(MedicalRecordService);
  private prescriptionService = inject(PrescriptionService);

  patient: User | null = null;
  appointments: Appointment[] = [];
  records: MedicalRecord[] = [];
  prescriptions: Prescription[] = [];
  isLoading = true;

  ngOnInit(): void {
    const patientId = this.route.snapshot.paramMap.get('id');
    if (!patientId) return;

    this.authService.getUserById(patientId).subscribe({
      next: (user) => { this.patient = user; this.isLoading = false; },
      error: () => this.isLoading = false
    });

    this.appointmentService.getPatientAppointments(patientId).subscribe({
      next: (apts) => this.appointments = apts
    });

    this.recordService.getPatientRecords(patientId).subscribe({
      next: (recs) => this.records = recs
    });

    this.prescriptionService.getPatientPrescriptions(patientId).subscribe({
      next: (presc) => this.prescriptions = presc
    });
  }
}