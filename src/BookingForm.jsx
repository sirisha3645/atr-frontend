
import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';

function BookingForm() {
  const location = useLocation();
  const driver = location.state;

  const [formData, setFormData] = useState({
    passengerName: '',
    seats: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const booking = {
      driverName: driver.name,
      from: driver.from,
      to: driver.to,
      passengerName: formData.passengerName,
      seats: formData.seats,
    };
    console.log('Booking Confirmed:', booking);
    alert('Booking Successful!');
    // Later: Save to backend or localStorage
    // Save for student
const studentBookings = JSON.parse(localStorage.getItem('studentBookings')) || [];
studentBookings.push(booking);
localStorage.setItem('studentBookings', JSON.stringify(studentBookings));

// Save for driver
const driverRides = JSON.parse(localStorage.getItem('driverRides')) || [];
driverRides.push(booking);
localStorage.setItem('driverRides', JSON.stringify(driverRides));

  };

  return (
    <div>
      <h2>Confirm Booking</h2>
      <p><strong>Driver:</strong> {driver.name}</p>
      <p><strong>Route:</strong> {driver.from} → {driver.to}</p>
      <form onSubmit={handleSubmit}>
        <input
          name="passengerName"
          placeholder="Passenger Name"
          onChange={handleChange}
          required
        />
        <input
          name="seats"
          type="number"
          placeholder="Number of Seats"
          onChange={handleChange}
          required
        />
        <button type="submit">Confirm Booking</button>
      </form>
    </div>
  );
}

export default BookingForm;

