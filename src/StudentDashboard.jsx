import React, { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';

function StudentDashboard() {
  const [form, setForm] = useState({
    name: '',
    from: '',
    to: '',
    time: '',
    distance: '',
    fare: '',
    seatsLeft: '',
    bookedBy: localStorage.getItem('userName') || ''
  });

  const role = localStorage.getItem('userRole');
  const navigate = useNavigate();

  if (role !== 'student') {
    return <Navigate to="/login" />;
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await fetch('http://localhost:5000/api/bookings/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      alert("Ride booked successfully!");
      setForm({ ...form, from: '', to: '', time: '', distance: '', fare: '', seatsLeft: '' });
    } catch (err) {
      console.error("Booking failed:", err);
    }
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Welcome, {form.bookedBy} 🎓</h2>
      <h3>Book a Ride</h3>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Driver Name" value={form.name} onChange={handleChange} required />
        <input name="from" placeholder="From" value={form.from} onChange={handleChange} required />
        <input name="to" placeholder="To" value={form.to} onChange={handleChange} required />
        <input name="time" placeholder="Time" value={form.time} onChange={handleChange} required />
        <input name="distance" placeholder="Distance (km)" value={form.distance} onChange={handleChange} required />
        <input name="fare" placeholder="Fare (₹)" value={form.fare} onChange={handleChange} required />
        <input name="seatsLeft" placeholder="Seats Left" value={form.seatsLeft} onChange={handleChange} required />
        <button type="submit">Book Ride</button>
      </form>
      <button onClick={() => { localStorage.clear(); navigate('/login'); }}>Logout</button>
    </div>
  );
}

export default StudentDashboard;






