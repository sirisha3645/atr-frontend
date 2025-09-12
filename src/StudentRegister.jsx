import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function StudentRegister() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    studentId: '',
    contact: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Student Registered:', formData);
    navigate('/search-route'); // Go to next step
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Student Registration</h2>
      <input name="name" placeholder="Name" onChange={handleChange} required />
      <input name="studentId" placeholder="Student ID" onChange={handleChange} required />
      <input name="contact" placeholder="Contact Info" onChange={handleChange} required />
      <button type="submit">Register</button>
    </form>
  );
}

export default StudentRegister;

