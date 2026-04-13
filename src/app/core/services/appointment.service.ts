import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Appointment } from '../models/appointment.model';

@Injectable({ providedIn: 'root' })
export class AppointmentService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  getAppointments(): Observable<Appointment[]> {
    return this.http.get<Appointment[]>(`${this.apiUrl}/appointments`);
  }

 getPatientAppointments(patientId: string): Observable<Appointment[]> {
  return this.http.get<Appointment[]>(`${this.apiUrl}/appointments`, {
    params: new HttpParams().set('patientId', patientId)
  });
}

  getDoctorAppointments(doctorId: string): Observable<Appointment[]> {
    return this.http.get<Appointment[]>(`${this.apiUrl}/appointments`, {
      params: new HttpParams().set('doctorId', doctorId)
    });
  }

  getDoctorAppointmentsByDate(doctorId: string, date: string): Observable<Appointment[]> {
    return this.http.get<Appointment[]>(`${this.apiUrl}/appointments`, {
      params: new HttpParams().set('doctorId', doctorId).set('date', date)
    });
  }

  bookAppointment(data: Appointment): Observable<Appointment> {
    return this.http.post<Appointment>(`${this.apiUrl}/appointments`, data);
  }

  updateAppointment(id: string, data: Partial<Appointment>): Observable<Appointment> {
    return this.http.patch<Appointment>(`${this.apiUrl}/appointments/${id}`, data);
  }

  deleteAppointment(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/appointments/${id}`);
  }

  getStats(): Observable<any> {
    return this.getAppointments().pipe(
      map(apts => ({
        total: apts.length,
        pending: apts.filter(a => a.status === 'pending').length,
        confirmed: apts.filter(a => a.status === 'confirmed').length,
        completed: apts.filter(a => a.status === 'completed').length,
        cancelled: apts.filter(a => a.status === 'cancelled').length
      }))
    );
  }
}