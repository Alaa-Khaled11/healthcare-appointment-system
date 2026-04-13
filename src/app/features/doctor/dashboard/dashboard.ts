import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { AppointmentService } from '../../../core/services/appointment.service';
import { Appointment } from '../../../core/models/appointment.model';
import { StatCardComponent } from '../../../shared/components/stat-card/stat-card';
import { DateFormatPipe } from '../../../shared/pipes/date-format.pipe';
import { StatusBadgePipe } from '../../../shared/pipes/status-badge.pipe';

@Component({
  selector: 'app-doctor-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    StatCardComponent,
    DateFormatPipe,
    StatusBadgePipe
  ],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DoctorDashboardComponent implements OnInit {
  private authService = inject(AuthService);
  private appointmentService = inject(AppointmentService);

  doctorName = '';
  appointments: Appointment[] = [];
  upcomingAppointments: Appointment[] = [];
  stats = { total: 0, pending: 0, confirmed: 0, completed: 0 };

  ngOnInit(): void {
    this.doctorName = this.authService.getCurrentUser()?.name || 'Doctor';
    this.loadData();
  }

  loadData(): void {
    const doctorId = this.authService.getCurrentUser()?.id;
    if (!doctorId) return;

    this.appointmentService.getDoctorAppointments(doctorId).subscribe({
      next: (apts) => {
        this.appointments = apts;
        this.upcomingAppointments = apts
          .filter(a => a.status !== 'cancelled' && a.status !== 'completed')
          .slice(0, 5);
        this.stats.total     = apts.length;
        this.stats.pending   = apts.filter(a => a.status === 'pending').length;
        this.stats.confirmed = apts.filter(a => a.status === 'confirmed').length;
        this.stats.completed = apts.filter(a => a.status === 'completed').length;
      }
    });
  }
}