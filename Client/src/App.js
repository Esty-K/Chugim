import React from 'react';
import { Routes, Route, Router } from 'react-router-dom';
import FamiliesPage from './components/FamiliesPage';
import 'primereact/resources/themes/lara-light-blue/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';
import Navbar from './components/Navbar';
import CoursesPage from './components/CoursesPage';
import TeachersPage from './components/TeachersPage';
import ExcelImport from './components/ExcelImport';

export default function App() {
  return (
    <>
      <Navbar />
      <div style={{ padding: '1rem' }}>
        <Routes>
          <Route
            path="/"
            element={
              <div style={styles.home}>
                <img src={'../../logo.png'} alt="לוגו" style={styles.logo} />
                <h1 style={styles.title}>ברוך הבא למערכת ניהול החוגים!</h1>
                <p style={styles.subtitle}>של העשרה בשירת דבורה בניהול המורה אלישבע</p>
              </div>
            }
          />         <Route path="/excel-import" element={<ExcelImport />} />
          <Route path="/families" element={<FamiliesPage />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/teachers" element={<TeachersPage />} />

          {/* כאן ניתן להוסיף דפים נוספים */}
        </Routes>
      </div>
    </>
  )
}
const styles = {
  container: {
    padding: '2rem',
    minHeight: 'calc(100vh - 60px)',
    backgroundColor: '#f0f4f8',
  },
  home: {
    textAlign: 'center',
    marginTop: '5rem',
  },
logo: {
  width: '300px',   // גדל פי 2
  marginBottom: '2rem',
}
,
  title: {
    fontSize: '2.5rem',
    color: '#2c3e50',
    marginBottom: '1rem',
  },
  subtitle: {
    fontSize: '1.25rem',
    color: '#34495e',
  },
};