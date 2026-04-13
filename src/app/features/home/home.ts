import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DoctorService } from '../../core/services/doctor.service';
import { Doctor } from '../../core/models/doctor.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent implements OnInit {
  private doctorService = inject(DoctorService);
  topDoctors: Doctor[] = [];

  ngOnInit(): void {
    this.doctorService.getDoctors().subscribe({
      next: (doctors) => this.topDoctors = doctors.slice(0, 3)
    });
  }
}