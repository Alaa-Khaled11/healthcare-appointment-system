import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppointmentService } from '../../../core/services/appointment.service';
import { Appointment } from '../../../core/models/appointment.model';
import { DateFormatPipe } from '../../../shared/pipes/date-format.pipe';
import { StatusBadgePipe } from '../../../shared/pipes/status-badge.pipe';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner';

@Component({
  selector: 'app-manage-appointments',
  standalone: true,
  imports: [CommonModule, FormsModule, DateFormatPipe, StatusBadgePipe, LoadingSpinnerComponent],
  templateUrl: './manage-appointments.html',
  styleUrls: ['./manage-appointments.css']
})
export class ManageAppointmentsComponent implements OnInit {
  private appointmentService = inject(AppointmentService);

  appointments: Appointment[] = [];
  filteredAppointments: Appointment[] = [];
  isLoading = true;
  activeFilter = 'all';
  searchText = '';
  successMessage = '';

  stats = { total: 0, pending: 0, confirmed: 0, completed: 0, cancelled: 0 };

  ngOnInit(): void {
    this.loadAppointments();
  }

  loadAppointments(): void {
    this.isLoading = true;
    this.appointmentService.getAppointments().subscribe({
      next: (apts) => {
        this.appointments = apts;
        this.filteredAppointments = apts;
        this.isLoading = false;
        this.calculateStats();
      },
      error: () => this.isLoading = false
    });
  }

  calculateStats(): void {
    this.stats.total = this.appointments.length;
    this.stats.pending = this.appointments.filter(a => a.status === 'pending').length;
    this.stats.confirmed = this.appointments.filter(a => a.status === 'confirmed').length;
    this.stats.completed = this.appointments.filter(a => a.status === 'completed').length;
    this.stats.cancelled = this.appointments.filter(a => a.status === 'cancelled').length;
  }

  filterBy(status: string): void {
    this.activeFilter = status;
    this.applyFilters();
  }

  applyFilters(): void {
    let result = this.appointments;

    if (this.activeFilter !== 'all') {
      result = result.filter(a => a.status === this.activeFilter);
    }

    if (this.searchText) {
      const text = this.searchText.toLowerCase();
      result = result.filter(a =>
        (a.patientName || '').toLowerCase().includes(text) ||
        (a.doctorName || '').toLowerCase().includes(text) ||
        a.date.includes(text)
      );
    }

    this.filteredAppointments = result;
  }

  updateStatus(id: string, status: 'confirmed' | 'completed' | 'cancelled'): void {
    this.appointmentService.updateAppointment(id, { status }).subscribe({
      next: () => {
        const apt = this.appointments.find(a => a.id === id);
        if (apt) apt.status = status;
        this.calculateStats();
        this.applyFilters();
        this.successMessage = `Appointment ${status} successfully!`;
        setTimeout(() => this.successMessage = '', 3000);
      }
    });
  }

  deleteAppointment(id: string): void {
    if (confirm('Are you sure you want to delete this appointment?')) {
      this.appointmentService.deleteAppointment(id).subscribe({
        next: () => {
          this.appointments = this.appointments.filter(a => a.id !== id);
          this.calculateStats();
          this.applyFilters();
          this.successMessage = 'Appointment deleted!';
          setTimeout(() => this.successMessage = '', 3000);
        }
      });
    }
  }
}