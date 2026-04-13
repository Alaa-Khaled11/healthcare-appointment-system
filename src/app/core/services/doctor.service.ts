import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Doctor } from '../models/doctor.model';

@Injectable({ providedIn: 'root' })
export class DoctorService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  getDoctors(search?: string, specialization?: string): Observable<Doctor[]> {
  let params = new HttpParams().set('role', 'doctor');
  
  if (specialization && specialization !== 'All' && specialization !== '') {
    params = params.set('specialization', specialization);
  }
  
  return this.http.get<Doctor[]>(`${this.apiUrl}/users`, { params }).pipe(
    map(doctors => {
    
      if (search && search.trim() !== '') {
        const searchLower = search.toLowerCase().trim();
        return doctors.filter(d =>
          d.name.toLowerCase().includes(searchLower)
        );
      }
      return doctors;
    })
  );
}

  getDoctorById(id: string): Observable<Doctor> {
    return this.http.get<Doctor>(`${this.apiUrl}/users/${id}`);
  }

  updateDoctor(id: string, data: Partial<Doctor>): Observable<Doctor> {
    return this.http.patch<Doctor>(`${this.apiUrl}/users/${id}`, data);
  }

  createDoctor(data: Doctor): Observable<Doctor> {
    return this.http.post<Doctor>(`${this.apiUrl}/users`, data);
  }

  deleteDoctor(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/users/${id}`);
  }

  getSpecializations(): Observable<string[]> {
    return this.http.get<Doctor[]>(`${this.apiUrl}/users?role=doctor`).pipe(
      map(doctors => [...new Set(doctors.map(d => d.specialization))])
    );
  }
}