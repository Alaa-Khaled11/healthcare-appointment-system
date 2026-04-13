import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { AppointmentService } from '../../../core/services/appointment.service';
import { Appointment } from '../../../core/models/appointment.model';
import { DateFormatPipe } from '../../../shared/pipes/date-format.pipe';
import { StatusBadgePipe } from '../../../shared/pipes/status-badge.pipe';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner';

@Component({
  selector: 'app-doctor-appointments',
  standalone: true,
  imports: [CommonModule, RouterLink, DateFormatPipe, StatusBadgePipe, LoadingSpinnerComponent],
  templateUrl: './appointments.html',
  styleUrls: ['./appointments.css']
})
export class DoctorAppointmentsComponent implements OnInit {
  private authService = inject(AuthService);
  private appointmentService = inject(AppointmentService);

  appointments: Appointment[] = [];
  filteredAppointments: Appointment[] = [];
  isLoading = true;
  activeFilter = 'all';

  ngOnInit(): void { this.loadAppointments(); }

  loadAppointments(): void {
    const doctorId = this.authService.getCurrentUser()?.id;
    if (!doctorId) return;
    this.appointmentService.getDoctorAppointments(doctorId).subscribe({
      next: (apts) => {
        this.appointments = apts;
        this.filteredAppointments = apts;
        this.isLoading = false;
      },
      error: () => this.isLoading = false
    });
  }

  filterBy(status: string): void {
    this.activeFilter = status;
    this.filteredAppointments = status === 'all'
      ? this.appointments
      : this.appointments.filter(a => a.status === status);
  }

  updateStatus(id: string, status: 'confirmed' | 'completed' | 'cancelled'): void {
    this.appointmentService.updateAppointment(id, { status }).subscribe({
      next: () => {
        const apt = this.appointments.find(a => a.id === id);
        if (apt) apt.status = status;
        this.filterBy(this.activeFilter);
      }
    });
  }
}