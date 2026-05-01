import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/sidebar.css';

const Sidebar = () => {
  const { user } = useAuth();
  const location = useLocation();

  const patientMenus = [
    { label: 'Dashboard', path: '/patient' },
    { label: 'My Profile', path: '/patient/profile' },
    { label: 'Book Appointment', path: '/patient/book-appointment' },
    { label: 'My Appointments', path: '/patient/appointments' },
    { label: 'Medical Records', path: '/patient/medical-records' },
    { label: 'Prescriptions', path: '/patient/prescriptions' },
    { label: 'Bills', path: '/patient/bills' },
  ];

  const doctorMenus = [
    { label: 'Dashboard', path: '/doctor' },
    { label: 'My Profile', path: '/doctor/profile' },
    { label: 'My Appointments', path: '/doctor/appointments' },
    { label: 'Patients', path: '/doctor/patients' },
    { label: 'Medical Records', path: '/doctor/medical-records' },
    { label: 'Prescriptions', path: '/doctor/prescriptions' },
  ];

  const adminMenus = [
    { label: 'Dashboard', path: '/admin' },
    { label: 'Users', path: '/admin/users' },
    { label: 'Doctors', path: '/admin/doctors' },
    { label: 'Appointments', path: '/admin/appointments' },
    { label: 'Bills', path: '/admin/bills' },
    { label: 'Reports', path: '/admin/reports' },
  ];

  let menus = [];
  if (user?.role === 'patient') menus = patientMenus;
  else if (user?.role === 'doctor') menus = doctorMenus;
  else if (user?.role === 'admin') menus = adminMenus;

  return (
    <div className="sidebar">
      <ul className="sidebar-menu">
        {menus.map((menu) => (
          <li key={menu.path}>
            <Link
              to={menu.path}
              className={location.pathname === menu.path ? 'active' : ''}
            >
              {menu.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;
