import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-patient-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './profile.html',
  styleUrls: ['./profile.css']
})
export class PatientProfileComponent implements OnInit {
  private fb          = inject(FormBuilder);
  private authService = inject(AuthService);

  isUpdating     = false;
  successMessage = '';

  profileForm = this.fb.group({
    name:     ['', Validators.required],
    email:    ['', [Validators.required, Validators.email]],
    phone:    ['', Validators.required],
    password: ['']
  });

  ngOnInit(): void {
    const user = this.authService.getCurrentUser();
    if (user) {
      this.profileForm.patchValue({
        name:  user.name,
        email: user.email,
        phone: user.phone
      });
    }
  }

  onSubmit(): void {
    if (this.profileForm.invalid) {
      this.profileForm.markAllAsTouched();
      return;
    }
    this.isUpdating = true;
    const user = this.authService.getCurrentUser();
    if (!user?.id) return;

    const data: any = { ...this.profileForm.value };
    if (!data.password) delete data.password;

    this.authService.updateProfile(user.id, data).subscribe({
      next: () => {
        this.isUpdating    = false;
        this.successMessage = 'Profile updated successfully!';
        setTimeout(() => this.successMessage = '', 3000);
      },
      error: () => this.isUpdating = false
    });
  }

  get userInitials(): string {
    const name = this.authService.getCurrentUser()?.name || 'P';
    return name.split(' ').map((n: string) => n[0])
               .join('').toUpperCase().substring(0, 2);
  }
}