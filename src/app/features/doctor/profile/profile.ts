import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { DoctorService } from '../../../core/services/doctor.service';
import { Doctor } from '../../../core/models/doctor.model';

@Component({
  selector: 'app-doctor-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './profile.html',
  styleUrls: ['./profile.css']
})
export class DoctorProfileComponent implements OnInit {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private doctorService = inject(DoctorService);

  isUpdating = false;
  successMessage = '';

  profileForm = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', Validators.required],
    specialization: ['', Validators.required],
    experience: [0, [Validators.required, Validators.min(0)]],
    bio: ['', Validators.required],
    password: ['']
  });

  ngOnInit(): void {
    const user = this.authService.getCurrentUser() as Doctor;
    if (user) {
      this.profileForm.patchValue({
        name: user.name, email: user.email, phone: user.phone,
        specialization: user.specialization || '', experience: user.experience || 0,
        bio: user.bio || ''
      });
    }
  }

  onSubmit(): void {
    if (this.profileForm.invalid) { this.profileForm.markAllAsTouched(); return; }
    this.isUpdating = true;
    const user = this.authService.getCurrentUser();
    if (!user?.id) return;

    const data: any = { ...this.profileForm.value };
    if (!data.password) delete data.password;

    this.doctorService.updateDoctor(user.id, data).subscribe({
      next: (updated) => {
        this.isUpdating = false;
        this.successMessage = 'Profile updated!';
        localStorage.setItem('currentUser', JSON.stringify(updated));
        setTimeout(() => this.successMessage = '', 3000);
      },
      error: () => this.isUpdating = false
    });
  }

  get userInitials(): string {
    const name = this.authService.getCurrentUser()?.name || 'D';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
  }
}