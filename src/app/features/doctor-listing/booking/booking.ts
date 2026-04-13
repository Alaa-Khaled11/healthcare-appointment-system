import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { DoctorService } from '../../../core/services/doctor.service';
import { AppointmentService } from '../../../core/services/appointment.service';
import { AuthService } from '../../../core/services/auth.service';
import { Doctor, TimeSlot } from '../../../core/models/doctor.model';
import { Appointment } from '../../../core/models/appointment.model';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './booking.html',
  styleUrls: ['./booking.css']
})
export class BookingComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private fb = inject(FormBuilder);
  private doctorService = inject(DoctorService);
  private appointmentService = inject(AppointmentService);
  private authService = inject(AuthService);

  doctor: Doctor | null = null;
  availableSlots: TimeSlot[] = [];
  selectedSlot: TimeSlot | null = null;
  isSubmitting = false;
  successMessage = '';

  bookingForm = this.fb.group({
    date: ['', Validators.required],
    notes: ['']
  });

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.doctorService.getDoctorById(id).subscribe({
        next: (doc) => {
          this.doctor = doc;
          this.availableSlots = doc.availableSlots.filter(s => !s.isBooked);
        }
      });
    }
  }

  selectSlot(slot: TimeSlot): void {
    this.selectedSlot = slot;
  }

 onSubmit(): void {
  if (!this.bookingForm.valid || !this.selectedSlot || !this.doctor) return;
  this.isSubmitting = true;

  const user = this.authService.getCurrentUser()!;

  const appointment: Appointment = {
    patientId: String(user.id),        
    doctorId: String(this.doctor.id),  
    patientName: user.name,
    doctorName: this.doctor.name,
    date: this.bookingForm.value.date!,
    timeSlot: `${this.selectedSlot.startTime} - ${this.selectedSlot.endTime}`,
    status: 'pending',
    notes: this.bookingForm.value.notes || '',
    createdAt: new Date().toISOString().split('T')[0]
  };

  this.appointmentService.bookAppointment(appointment).subscribe({
    next: () => {
      this.isSubmitting = false;
      this.successMessage = 'Appointment booked successfully!';
      setTimeout(() => this.router.navigate(['/patient/appointments']), 2000);
    },
    error: () => this.isSubmitting = false
  });
} }
  