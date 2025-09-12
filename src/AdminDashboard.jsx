import React, { useEffect, useState } from 'react';

function AdminDashboard() {
  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState([]);
  const role = localStorage.getItem('userRole');

  useEffect(() => {
    const allBookings = JSON.parse(localStorage.getItem('allBookings')) || [];
    setBookings(allBookings);

    const allUsers = JSON.parse(localStorage.getItem('users')) || [];
    setUsers(allUsers);
  }, []);

  const totalRides = bookings.length;
  const cancelled = bookings.filter(b => b.status === "Cancelled").length;
  const completed = bookings.filter(b => b.status === "Completed").length;
  const active = totalRides - cancelled - completed;
  const totalEarnings = bookings.reduce((sum, b) => {
    const dist = parseFloat(b.distance || 0);
    return sum + (b.status === "Completed" ? dist * 3 : 0);
  }, 0).toFixed(2);

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Admin Dashboard 🛡️</h2>

      <div style={{ marginBottom: '2rem', background: '#f0f0f0', padding: '1rem', borderRadius: '8px' }}>
        <h3>📊 System Summary</h3>
        <p><strong>Total Bookings:</strong> {totalRides}</p>
        <p><strong>Active:</strong> {active}</p>
        <p><strong>Completed:</strong> {completed}</p>
        <p><strong>Cancelled:</strong> {cancelled}</p>
        <p><strong>Total Earnings:</strong> ₹{totalEarnings}</p>
      </div>

      <h3>📦 All Bookings</h3>
      {bookings.map((ride, index) => (
        <div key={index} style={{ border: '1px solid #ccc', padding: '1rem', marginBottom: '1rem' }}>
          <p><strong>Student:</strong> {ride.bookedBy}</p>
          <p><strong>Driver:</strong> {ride.name}</p>
          <p><strong>Route:</strong> {ride.from} → {ride.to}</p>
          <p><strong>Time:</strong> {ride.time}</p>
          <p><strong>Status:</strong> {ride.status}</p>
          <p><strong>Fare:</strong> ₹{ride.fare}</p>
          <p><strong>Distance:</strong> {ride.distance} km</p>
        </div>
      ))}

      <h3>👥 Registered Users</h3>
      {users.map((user, index) => (
        <div key={index} style={{ border: '1px solid #ddd', padding: '0.5rem', marginBottom: '0.5rem' }}>
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Role:</strong> {user.role}</p>
        </div>
      ))}
    </div>
  );
}

export default AdminDashboard;



