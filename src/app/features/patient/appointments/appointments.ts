import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { AppointmentService } from '../../../core/services/appointment.service';
import { Appointment } from '../../../core/models/appointment.model';
import { DateFormatPipe } from '../../../shared/pipes/date-format.pipe';
import { StatusBadgePipe } from '../../../shared/pipes/status-badge.pipe';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner';

@Component({
  selector: 'app-patient-appointments',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, DateFormatPipe, StatusBadgePipe, LoadingSpinnerComponent],
  templateUrl: './appointments.html',
  styleUrls: ['./appointments.css']
})
export class PatientAppointmentsComponent implements OnInit {
  private authService = inject(AuthService);
  private appointmentService = inject(AppointmentService);

  appointments: Appointment[] = [];
  filteredAppointments: Appointment[] = [];
  isLoading = true;
  activeFilter = 'all';
  successMessage = '';

  showReschedule = false;
  rescheduleId: string | null = null;
  newDate = '';
  newTimeSlot = '';

  ngOnInit(): void { this.loadAppointments(); }

 loadAppointments(): void {
  const user = this.authService.getCurrentUser();
  
  if (!user || !user.id) {
    console.log('No user found!');
    return;
  }

  const patientId = String(user.id); 
  console.log('Loading appointments for patientId:', patientId);

  this.appointmentService.getPatientAppointments(patientId).subscribe({
    next: (apts) => {
      console.log('Appointments found:', apts); 
      this.appointments = apts;
      this.filteredAppointments = apts;
      this.isLoading = false;
    },
    error: (err) => {
      console.error('Error:', err);
      this.isLoading = false;
    }
  });
}

  filterBy(status: string): void {
    this.activeFilter = status;
    this.filteredAppointments = status === 'all'
      ? this.appointments
      : this.appointments.filter(a => a.status === status);
  }

  cancelAppointment(id: string): void {
    if (confirm('Are you sure you want to cancel this appointment?')) {
      this.appointmentService.updateAppointment(id, { status: 'cancelled' }).subscribe({
        next: () => {
          const apt = this.appointments.find(a => a.id === id);
          if (apt) apt.status = 'cancelled';
          this.filterBy(this.activeFilter);
          this.successMessage = 'Appointment cancelled successfully!';
          setTimeout(() => this.successMessage = '', 3000);
        }
      });
    }
  }

  // Reschedule Methods
  openReschedule(apt: Appointment): void {
    this.rescheduleId = apt.id!;
    this.newDate = apt.date;
    this.newTimeSlot = apt.timeSlot;
    this.showReschedule = true;
  }

  closeReschedule(): void {
    this.showReschedule = false;
    this.rescheduleId = null;
    this.newDate = '';
    this.newTimeSlot = '';
  }

  confirmReschedule(): void {
    if (!this.rescheduleId || !this.newDate || !this.newTimeSlot) return;

    this.appointmentService.updateAppointment(this.rescheduleId, {
      date: this.newDate,
      timeSlot: this.newTimeSlot,
      status: 'pending'
    }).subscribe({
      next: () => {
        const apt = this.appointments.find(a => a.id === this.rescheduleId);
        if (apt) {
          apt.date = this.newDate;
          apt.timeSlot = this.newTimeSlot;
          apt.status = 'pending';
        }
        this.closeReschedule();
        this.filterBy(this.activeFilter);
        this.successMessage = 'Appointment rescheduled successfully!';
        setTimeout(() => this.successMessage = '', 3000);
      }
    });
  }
}