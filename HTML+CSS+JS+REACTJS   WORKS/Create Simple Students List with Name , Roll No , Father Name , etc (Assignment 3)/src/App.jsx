import React, { useState } from 'react';
import StudentCard from './components/StudentCard';
import StudentForm from './components/StudentForm';
import './App.css';

function App() {
  const [students, setStudents] = useState([
    {
      id: 1,
      name: 'Muhammad Usman',
      rollNo: 'SE-101',
      fatherName: 'Tariq Farooq',
      course: 'Artificial Intelligence',
      batch: 'Batch 10'
    },
    {
      id: 2,
      name: 'Ali Raza',
      rollNo: 'SE-102',
      fatherName: 'Ghulam Raza',
      course: 'Web & Mobile Dev',
      batch: 'Batch 11'
    },
    {
      id: 3,
      name: 'Syed Hamza',
      rollNo: 'SE-103',
      fatherName: 'Syed Nadeem',
      course: 'Cloud Computing',
      batch: 'Batch 11'
    }
  ]);

  const handleAddStudent = (newStudent) => {
    setStudents((prev) => [newStudent, ...prev]);
  };

  const handleDeleteStudent = (id) => {
    setStudents((prev) => prev.filter((student) => student.id !== id));
  };

  return (
    <main className="app-layout">
      <header className="page-header">
        <h1>Student Management Portal</h1>
        <p>Total Enrolled Students: <strong>{students.length}</strong></p>
      </header>

      {/* Form Component */}
      <StudentForm onAddStudent={handleAddStudent} />

      {/* Dynamic List Rendering */}
      <section className="students-grid">
        {students.length === 0 ? (
          <div className="empty-state">No students found. Add one above!</div>
        ) : (
          students.map((student) => (
            <StudentCard
              key={student.id}
              student={student}
              onDelete={handleDeleteStudent}
            />
          ))
        )}
      </section>
    </main>
  );
}

export default App;