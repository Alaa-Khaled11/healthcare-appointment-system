import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { DoctorService } from '../../../core/services/doctor.service';
import { Doctor } from '../../../core/models/doctor.model';
import { DateFormatPipe } from '../../../shared/pipes/date-format.pipe';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner';

@Component({
  selector: 'app-manage-doctors',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, DateFormatPipe, LoadingSpinnerComponent],
  templateUrl: './manage-doctors.html',
  styleUrls: ['./manage-doctors.css']
})
export class ManageDoctorsComponent implements OnInit {
  private doctorService = inject(DoctorService);
  private fb = inject(FormBuilder);

  doctors: Doctor[] = [];
  isLoading = true;
  showForm = false;
  editMode = false;
  currentDoctorId: string | null = null;
  successMessage = '';
  isSubmitting = false;

  doctorForm = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
    phone: ['', Validators.required],
    specialization: ['', Validators.required],
    experience: [0, [Validators.required, Validators.min(0)]],
    bio: ['', Validators.required],
    rating: [4.5, [Validators.min(0), Validators.max(5)]],
    reviewCount: [0, Validators.min(0)]
  });

  ngOnInit(): void {
    this.loadDoctors();
  }

  loadDoctors(): void {
    this.isLoading = true;
    this.doctorService.getDoctors().subscribe({
      next: (doctors) => {
        this.doctors = doctors;
        this.isLoading = false;
      },
      error: () => this.isLoading = false
    });
  }

  onSubmit(): void {
    if (this.doctorForm.invalid) {
      this.doctorForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    const formData = this.doctorForm.value;

    const doctorData: any = {
      ...formData,
      role: 'doctor',
      availableSlots: [],
      active: true,
      createdAt: new Date().toISOString().split('T')[0]
    };

    if (this.editMode && this.currentDoctorId) {
      delete doctorData.createdAt;
      this.doctorService.updateDoctor(this.currentDoctorId, doctorData).subscribe({
        next: () => {
          this.loadDoctors();
          this.resetForm();
          this.isSubmitting = false;
          this.successMessage = 'Doctor updated successfully!';
          setTimeout(() => this.successMessage = '', 3000);
        },
        error: () => this.isSubmitting = false
      });
    } else {
      this.doctorService.createDoctor(doctorData as Doctor).subscribe({
        next: () => {
          this.loadDoctors();
          this.resetForm();
          this.isSubmitting = false;
          this.successMessage = 'Doctor added successfully!';
          setTimeout(() => this.successMessage = '', 3000);
        },
        error: () => this.isSubmitting = false
      });
    }
  }

  editDoctor(doctor: Doctor): void {
    this.doctorForm.patchValue({
      name: doctor.name,
      email: doctor.email,
      password: '',
      phone: doctor.phone,
      specialization: doctor.specialization,
      experience: doctor.experience,
      bio: doctor.bio,
      rating: doctor.rating,
      reviewCount: doctor.reviewCount
    });
    this.editMode = true;
    this.currentDoctorId = doctor.id!;
    this.showForm = true;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  deleteDoctor(id: string, name: string): void {
    if (confirm(`Are you sure you want to delete ${name}?`)) {
      this.doctorService.deleteDoctor(id).subscribe({
        next: () => {
          this.doctors = this.doctors.filter(d => d.id !== id);
          this.successMessage = 'Doctor deleted successfully!';
          setTimeout(() => this.successMessage = '', 3000);
        }
      });
    }
  }

  resetForm(): void {
    this.doctorForm.reset({ rating: 4.5, reviewCount: 0, experience: 0 });
    this.editMode = false;
    this.currentDoctorId = null;
    this.showForm = false;
  }
}