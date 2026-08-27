import React, { useState } from 'react';
import './StudentForm.css';

const StudentForm = ({ onAddStudent }) => {
  const [formData, setFormData] = useState({
    name: '',
    rollNo: '',
    fatherName: '',
    course: '',
    batch: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.rollNo) return;

    onAddStudent({
      ...formData,
      id: Date.now()
    });

    setFormData({
      name: '',
      rollNo: '',
      fatherName: '',
      course: '',
      batch: ''
    });
  };

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <h3>Add New Student</h3>
      
      <div className="form-grid">
        <input 
          type="text" 
          name="name" 
          placeholder="Student Name" 
          value={formData.name} 
          onChange={handleChange} 
          required 
        />
        <input 
          type="text" 
          name="rollNo" 
          placeholder="Roll Number" 
          value={formData.rollNo} 
          onChange={handleChange} 
          required 
        />
        <input 
          type="text" 
          name="fatherName" 
          placeholder="Father's Name" 
          value={formData.fatherName} 
          onChange={handleChange} 
          required 
        />
        <input 
          type="text" 
          name="course" 
          placeholder="Course (e.g. Web & App Dev)" 
          value={formData.course} 
          onChange={handleChange} 
          required 
        />
        <input 
          type="text" 
          name="batch" 
          placeholder="Batch (e.g. Batch 12)" 
          value={formData.batch} 
          onChange={handleChange} 
          required 
        />
      </div>

      <button type="submit" className="btn-submit">Add Student to List</button>
    </form>
  );
};

export default StudentForm;