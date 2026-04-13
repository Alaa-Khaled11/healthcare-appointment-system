import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DoctorService } from '../../../core/services/doctor.service';
import { AuthService } from '../../../core/services/auth.service';
import { AppointmentService } from '../../../core/services/appointment.service';
import { StatCardComponent } from '../../../shared/components/stat-card/stat-card';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, StatCardComponent],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class AdminDashboardComponent implements OnInit {
  private doctorService = inject(DoctorService);
  private authService = inject(AuthService);
  private appointmentService = inject(AppointmentService);

  stats = { doctors: 0, patients: 0, appointments: 0, pending: 0, confirmed: 0, completed: 0 };

  ngOnInit(): void { this.loadStats(); }

  loadStats(): void {
    this.doctorService.getDoctors().subscribe({ next: (d) => this.stats.doctors = d.length });
    this.authService.getPatients().subscribe({ next: (p) => this.stats.patients = p.length });
    this.appointmentService.getAppointments().subscribe({
      next: (a) => {
        this.stats.appointments = a.length;
        this.stats.pending = a.filter(x => x.status === 'pending').length;
        this.stats.confirmed = a.filter(x => x.status === 'confirmed').length;
        this.stats.completed = a.filter(x => x.status === 'completed').length;
      }
    });
  }
}