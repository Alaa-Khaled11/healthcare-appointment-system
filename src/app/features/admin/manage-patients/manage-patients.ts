import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { AppointmentService } from '../../../core/services/appointment.service';
import { User } from '../../../core/models/user.model';
import { DateFormatPipe } from '../../../shared/pipes/date-format.pipe';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner';

@Component({
  selector: 'app-manage-patients',
  standalone: true,
  imports: [CommonModule, FormsModule, DateFormatPipe, LoadingSpinnerComponent],
  templateUrl: './manage-patients.html',
  styleUrls: ['./manage-patients.css']
})
export class ManagePatientsComponent implements OnInit {
  private authService = inject(AuthService);
  private appointmentService = inject(AppointmentService);

  patients: User[] = [];
  filteredPatients: User[] = [];
  searchText = '';
  isLoading = true;
  successMessage = '';
  patientAppointmentCounts: { [key: string]: number } = {};

  ngOnInit(): void {
    this.loadPatients();
  }

  loadPatients(): void {
    this.isLoading = true;
    this.authService.getPatients().subscribe({
      next: (patients) => {
        this.patients = patients;
        this.filteredPatients = patients;
        this.isLoading = false;
        this.loadAppointmentCounts();
      },
      error: () => this.isLoading = false
    });
  }

  loadAppointmentCounts(): void {
    this.appointmentService.getAppointments().subscribe({
      next: (apts) => {
        this.patients.forEach(p => {
          this.patientAppointmentCounts[p.id!] = apts.filter(a => a.patientId === p.id).length;
        });
      }
    });
  }

  searchPatients(): void {
    if (!this.searchText) {
      this.filteredPatients = this.patients;
    } else {
      const text = this.searchText.toLowerCase();
      this.filteredPatients = this.patients.filter(p =>
        p.name.toLowerCase().includes(text) || p.email.toLowerCase().includes(text)
      );
    }
  }

  toggleActive(patient: User): void {
    const newStatus = !patient.active;
    const action = newStatus ? 'activate' : 'deactivate';
    if (confirm(`Are you sure you want to ${action} ${patient.name}?`)) {
      this.authService.updateProfile(patient.id!, { active: newStatus } as any).subscribe({
        next: () => {
          patient.active = newStatus;
          this.successMessage = `Patient ${action}d successfully!`;
          setTimeout(() => this.successMessage = '', 3000);
        }
      });
    }
  }

  deletePatient(id: string, name: string): void {
    if (confirm(`Are you sure you want to delete ${name}? This cannot be undone.`)) {
      this.authService.deleteUser(id).subscribe({
        next: () => {
          this.patients = this.patients.filter(p => p.id !== id);
          this.filteredPatients = this.filteredPatients.filter(p => p.id !== id);
          this.successMessage = 'Patient deleted successfully!';
          setTimeout(() => this.successMessage = '', 3000);
        }
      });
    }
  }
}