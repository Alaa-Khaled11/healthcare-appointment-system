import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DoctorService } from '../../../core/services/doctor.service';
import { AuthService } from '../../../core/services/auth.service';
import { Doctor } from '../../../core/models/doctor.model';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner';

@Component({
  selector: 'app-doctor-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, LoadingSpinnerComponent],
  templateUrl: './doctor-detail.html',
  styleUrls: ['./doctor-detail.css']
})
export class DoctorDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private doctorService = inject(DoctorService);
  authService = inject(AuthService);

  doctor: Doctor | null = null;
  isLoading = true;

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.doctorService.getDoctorById(id).subscribe({
        next: (res) => { this.doctor = res; this.isLoading = false; },
        error: () => this.isLoading = false
      });
    }
  }

  get availableDays(): string[] {
    if (!this.doctor) return [];
    const days = this.doctor.availableSlots.map(s => s.day);
    return [...new Set(days)];
  }

  getSlotsByDay(day: string) {
    return this.doctor?.availableSlots.filter(s => s.day === day) || [];
  }
}