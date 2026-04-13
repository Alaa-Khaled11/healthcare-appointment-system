# 🏥 HealthCare Appointment System

A modern **Healthcare Appointment System** built with **Angular** and **json-server** (mock REST API).  
The system supports **role-based access** for **Patient**, **Doctor**, and **Admin** to manage appointments, medical records, and prescriptions.

---

## ✨ Key Features

### 🔐 Authentication (Simulated)
- Register & Login (Patient / Doctor)
- Role-based route protection using **Guards**
- Fake token stored in `localStorage`
- HTTP **Interceptor** attaches token to requests

### 👤 Patient
- Browse doctors list
- Search & filter doctors by specialization/name
- View doctor profile details
- Book appointments using available time slots
- View upcoming & past appointments
- Cancel appointments
- View medical records & prescriptions

### 👨‍⚕️ Doctor
- View daily and upcoming appointments
- Accept / reject / complete appointments
- View patient history
- Create and manage prescriptions
- Update profile and availability (if enabled)

### 🛡️ Admin
- Dashboard with key statistics (doctors, patients, appointments)
- Manage doctors (add / edit / delete)
- Manage patients (activate / deactivate / delete)
- View and manage all appointments

---

## 🧩 Angular Concepts Demonstrated
- Standalone Components
- Routing
- Guards (AuthGuard / RoleGuard)
- Interceptors
- Reactive Forms
- Services + Dependency Injection
- Pipes (Date formatting, Status badge, Search filter)
- Component Communication (@Input / @Output)
- Responsive UI with Bootstrap

---

## 🛠️ Tech Stack
- **Angular**
- **TypeScript**
- **Bootstrap 5**
- **json-server**
- **RxJS**

---

## 📦 Installation & Run

### 1) Clone the repository
```bash
git clone https://github.com/Alaa-Khaled11/healthcare-appointment-system.git
cd healthcare-appointment-system


