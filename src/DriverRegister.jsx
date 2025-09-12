import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function DriverRegister() {
  const [formData, setFormData] = useState({
    name: '',
    from: '',
    to: '',
    seats: '',
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const drivers = JSON.parse(localStorage.getItem('drivers')) || [];
    localStorage.setItem('drivers', JSON.stringify([...drivers, formData]));
    alert("Driver registered successfully!");
    navigate('/driver-dashboard');
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Driver Registration 🛺</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Driver Name" onChange={handleChange} required />
        <input name="from" placeholder="From Location" onChange={handleChange} required />
        <input name="to" placeholder="To Location" onChange={handleChange} required />
        <input name="seats" type="number" placeholder="Available Seats" onChange={handleChange} required />
        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default DriverRegister;



