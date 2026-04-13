import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { DoctorService } from '../../../core/services/doctor.service';
import { Doctor } from '../../../core/models/doctor.model';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-doctor-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, LoadingSpinnerComponent],
  templateUrl: './doctor-list.html',
  styleUrls: ['./doctor-list.css']
})
export class DoctorListComponent implements OnInit {
  private doctorService = inject(DoctorService);

  doctors: Doctor[] = [];
  search = '';
  specialization = '';
  specializations: string[] = [];
  isLoading = true;

  ngOnInit(): void {
    this.loadDoctors();
    this.doctorService.getSpecializations().subscribe({
      next: (specs) => this.specializations = specs
    });
  }

  loadDoctors(): void {
    this.isLoading = true;
    this.doctorService.getDoctors(this.search, this.specialization).subscribe({
      next: (res) => { this.doctors = res; this.isLoading = false; },
      error: () => this.isLoading = false
    });
  }

  clearFilters(): void {
    this.search = '';
    this.specialization = '';
    this.loadDoctors();
  }
}