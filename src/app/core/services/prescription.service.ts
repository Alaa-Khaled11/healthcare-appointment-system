import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Prescription } from '../models/prescription.model';

@Injectable({ providedIn: 'root' })
export class PrescriptionService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  getPatientPrescriptions(patientId: string): Observable<Prescription[]> {
    return this.http.get<Prescription[]>(`${this.apiUrl}/prescriptions`, {
      params: new HttpParams().set('patientId', patientId)
    });
  }

  getDoctorPrescriptions(doctorId: string): Observable<Prescription[]> {
    return this.http.get<Prescription[]>(`${this.apiUrl}/prescriptions`, {
      params: new HttpParams().set('doctorId', doctorId)
    });
  }

  getPrescriptionByAppointment(appointmentId: string): Observable<Prescription[]> {
    return this.http.get<Prescription[]>(`${this.apiUrl}/prescriptions`, {
      params: new HttpParams().set('appointmentId', appointmentId)
    });
  }

  createPrescription(data: Prescription): Observable<Prescription> {
    return this.http.post<Prescription>(`${this.apiUrl}/prescriptions`, data);
  }

  updatePrescription(id: string, data: Partial<Prescription>): Observable<Prescription> {
    return this.http.patch<Prescription>(`${this.apiUrl}/prescriptions/${id}`, data);
  }

  deletePrescription(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/prescriptions/${id}`);
  }
}