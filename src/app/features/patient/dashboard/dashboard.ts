import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { AppointmentService } from '../../../core/services/appointment.service';
import { DoctorService } from '../../../core/services/doctor.service';
import { Appointment } from '../../../core/models/appointment.model';
import { Doctor } from '../../../core/models/doctor.model';
import { StatCardComponent } from '../../../shared/components/stat-card/stat-card';
import { DateFormatPipe } from '../../../shared/pipes/date-format.pipe';
import { StatusBadgePipe } from '../../../shared/pipes/status-badge.pipe';

@Component({
  selector: 'app-patient-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, StatCardComponent, DateFormatPipe, StatusBadgePipe],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class PatientDashboardComponent implements OnInit {
  private authService = inject(AuthService);
  private appointmentService = inject(AppointmentService);
  private doctorService = inject(DoctorService);

  userName = '';
  appointments: Appointment[] = [];
  upcomingAppointments: Appointment[] = [];
  doctors: Doctor[] = [];
  stats = { total: 0, pending: 0, confirmed: 0, completed: 0 };

  ngOnInit(): void {
    this.userName = this.authService.getCurrentUser()?.name || 'Patient';
    this.loadData();
  }

  loadData(): void {
    const patientId = this.authService.getCurrentUser()?.id;
    if (!patientId) return;

    this.appointmentService.getPatientAppointments(patientId).subscribe({
      next: (apts) => {
        this.appointments = apts;
        this.upcomingAppointments = apts
          .filter(a => a.status !== 'cancelled' && a.status !== 'completed')
          .slice(0, 5);
        this.stats.total = apts.length;
        this.stats.pending = apts.filter(a => a.status === 'pending').length;
        this.stats.confirmed = apts.filter(a => a.status === 'confirmed').length;
        this.stats.completed = apts.filter(a => a.status === 'completed').length;
      }
    });

    this.doctorService.getDoctors().subscribe({
      next: (docs) => this.doctors = docs.slice(0, 3)
    });
  }
}