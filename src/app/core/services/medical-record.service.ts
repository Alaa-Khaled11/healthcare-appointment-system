import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { MedicalRecord } from '../models/medical-record.model';

@Injectable({ providedIn: 'root' })
export class MedicalRecordService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  getPatientRecords(patientId: string): Observable<MedicalRecord[]> {
    return this.http.get<MedicalRecord[]>(`${this.apiUrl}/medicalRecords`, {
      params: new HttpParams().set('patientId', patientId)
    });
  }

  createRecord(data: MedicalRecord): Observable<MedicalRecord> {
    return this.http.post<MedicalRecord>(`${this.apiUrl}/medicalRecords`, data);
  }

  updateRecord(id: string, data: Partial<MedicalRecord>): Observable<MedicalRecord> {
    return this.http.patch<MedicalRecord>(`${this.apiUrl}/medicalRecords/${id}`, data);
  }

  deleteRecord(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/medicalRecords/${id}`);
  }
}