import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home').then(m => m.HomeComponent)
  },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login').then(m => m.LoginComponent)
  },
  {
    path: 'register',
    loadComponent: () => import('./features/auth/register/register').then(m => m.RegisterComponent)
  },
  {
    path: 'doctors',
    loadComponent: () => import('./features/doctor-listing/doctor-list/doctor-list').then(m => m.DoctorListComponent)
  },
  {
    path: 'doctors/:id',
    loadComponent: () => import('./features/doctor-listing/doctor-detail/doctor-detail').then(m => m.DoctorDetailComponent)
  },
  {
    path: 'doctors/:id/book',
    canActivate: [authGuard, roleGuard],
    data: { roles: ['patient'] },
    loadComponent: () => import('./features/doctor-listing/booking/booking').then(m => m.BookingComponent)
  },

  
  {
    path: 'patient/dashboard',
    canActivate: [authGuard, roleGuard],
    data: { roles: ['patient'] },
    loadComponent: () => import('./features/patient/dashboard/dashboard').then(m => m.PatientDashboardComponent)
  },
  {
    path: 'patient/appointments',
    canActivate: [authGuard, roleGuard],
    data: { roles: ['patient'] },
    loadComponent: () => import('./features/patient/appointments/appointments').then(m => m.PatientAppointmentsComponent)
  },
  {
    path: 'patient/records',
    canActivate: [authGuard, roleGuard],
    data: { roles: ['patient'] },
    loadComponent: () => import('./features/patient/medical-records/medical-records').then(m => m.PatientMedicalRecordsComponent)
  },
  {
    path: 'patient/profile',
    canActivate: [authGuard, roleGuard],
    data: { roles: ['patient'] },
    loadComponent: () => import('./features/patient/profile/profile').then(m => m.PatientProfileComponent)
  },

  
  {
    path: 'doctor/dashboard',
    canActivate: [authGuard, roleGuard],
    data: { roles: ['doctor'] },
    loadComponent: () => import('./features/doctor/dashboard/dashboard').then(m => m.DoctorDashboardComponent)
  },
  {
    path: 'doctor/appointments',
    canActivate: [authGuard, roleGuard],
    data: { roles: ['doctor'] },
    loadComponent: () => import('./features/doctor/appointments/appointments').then(m => m.DoctorAppointmentsComponent)
  },
  {
    path: 'doctor/patients/:id',
    canActivate: [authGuard, roleGuard],
    data: { roles: ['doctor'] },
    loadComponent: () => import('./features/doctor/patients/patients').then(m => m.DoctorPatientsComponent)
  },
  {
    path: 'doctor/prescriptions',
    canActivate: [authGuard, roleGuard],
    data: { roles: ['doctor'] },
    loadComponent: () => import('./features/doctor/prescriptions/prescriptions').then(m => m.DoctorPrescriptionsComponent)
  },
  {
    path: 'doctor/profile',
    canActivate: [authGuard, roleGuard],
    data: { roles: ['doctor'] },
    loadComponent: () => import('./features/doctor/profile/profile').then(m => m.DoctorProfileComponent)
  },


  {
    path: 'admin/dashboard',
    canActivate: [authGuard, roleGuard],
    data: { roles: ['admin'] },
    loadComponent: () => import('./features/admin/dashboard/dashboard').then(m => m.AdminDashboardComponent)
  },
  {
    path: 'admin/doctors',
    canActivate: [authGuard, roleGuard],
    data: { roles: ['admin'] },
    loadComponent: () => import('./features/admin/manage-doctors/manage-doctors').then(m => m.ManageDoctorsComponent)
  },
  {
    path: 'admin/patients',
    canActivate: [authGuard, roleGuard],
    data: { roles: ['admin'] },
    loadComponent: () => import('./features/admin/manage-patients/manage-patients').then(m => m.ManagePatientsComponent)
  },
  {
    path: 'admin/appointments',
    canActivate: [authGuard, roleGuard],
    data: { roles: ['admin'] },
    loadComponent: () => import('./features/admin/manage-appointments/manage-appointments').then(m => m.ManageAppointmentsComponent)
  },

  {
    path: 'not-found',
    loadComponent: () => import('./features/not-found/not-found').then(m => m.NotFoundComponent)
  },

  
  {
    path: '**',
    redirectTo: 'not-found'
  }
];