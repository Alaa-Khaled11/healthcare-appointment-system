import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators, FormArray } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { PrescriptionService } from '../../../core/services/prescription.service';
import { AppointmentService } from '../../../core/services/appointment.service';
import { Prescription } from '../../../core/models/prescription.model';
import { Appointment } from '../../../core/models/appointment.model';
import { DateFormatPipe } from '../../../shared/pipes/date-format.pipe';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner';

@Component({
  selector: 'app-doctor-prescriptions',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, DateFormatPipe, LoadingSpinnerComponent],
  templateUrl: './prescriptions.html',
  styleUrls: ['./prescriptions.css']
})
export class DoctorPrescriptionsComponent implements OnInit {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private prescriptionService = inject(PrescriptionService);
  private appointmentService = inject(AppointmentService);

  prescriptions: Prescription[] = [];
  appointments: Appointment[] = [];
  isLoading = true;
  showForm = false;
  isSubmitting = false;
  successMessage = '';

  prescriptionForm = this.fb.group({
    appointmentId: ['', Validators.required],
    patientId: ['', Validators.required],
    diagnosis: ['', Validators.required],
    notes: [''],
    medications: this.fb.array([this.createMedication()])
  });

  get medications(): FormArray { return this.prescriptionForm.get('medications') as FormArray; }

  createMedication() {
    return this.fb.group({
      name: ['', Validators.required],
      dosage: ['', Validators.required],
      frequency: ['', Validators.required],
      duration: ['', Validators.required]
    });
  }

  addMedication(): void { this.medications.push(this.createMedication()); }

  removeMedication(i: number): void { if (this.medications.length > 1) this.medications.removeAt(i); }

  ngOnInit(): void { this.loadData(); }

  loadData(): void {
    const doctorId = this.authService.getCurrentUser()?.id;
    if (!doctorId) return;

    this.prescriptionService.getDoctorPrescriptions(doctorId).subscribe({
      next: (res) => { this.prescriptions = res; this.isLoading = false; },
      error: () => this.isLoading = false
    });

    this.appointmentService.getDoctorAppointments(doctorId).subscribe({
      next: (apts) => this.appointments = apts.filter(a => a.status === 'confirmed' || a.status === 'completed')
    });
  }

  onAppointmentSelect(): void {
    const aptId = this.prescriptionForm.value.appointmentId;
    const apt = this.appointments.find(a => a.id === aptId);
    if (apt) this.prescriptionForm.patchValue({ patientId: apt.patientId });
  }

  onSubmit(): void {
    if (this.prescriptionForm.invalid) { this.prescriptionForm.markAllAsTouched(); return; }
    this.isSubmitting = true;
    const doctorId = this.authService.getCurrentUser()?.id;
    const v = this.prescriptionForm.value;

    const data: Prescription = {
      appointmentId: v.appointmentId!,
      patientId: v.patientId!,
      doctorId: doctorId!,
      diagnosis: v.diagnosis!,
      notes: v.notes || '',
      medications: v.medications as any,
      createdAt: new Date().toISOString().split('T')[0]
    };

    this.prescriptionService.createPrescription(data).subscribe({
      next: (res) => {
        this.prescriptions.unshift(res);
        this.isSubmitting = false;
        this.showForm = false;
        this.successMessage = 'Prescription created successfully!';
        this.prescriptionForm.reset();
        this.medications.clear();
        this.medications.push(this.createMedication());
        setTimeout(() => this.successMessage = '', 3000);
      },
      error: () => this.isSubmitting = false
    });
  }

  deletePrescription(id: string): void {
    if (confirm('Delete this prescription?')) {
      this.prescriptionService.deletePrescription(id).subscribe({
        next: () => this.prescriptions = this.prescriptions.filter(p => p.id !== id)
      });
    }
  }
}