import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function BookRide() {
  const { state } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!state) return;

    // 🔐 Prevent overbooking
    if (state.seats <= 0) {
      alert("No seats available for this ride.");
      navigate('/student-history');
      return;
    }

    const userEmail = localStorage.getItem('userEmail'); // or userName

    // 📝 Create enriched booking object
    const booking = {
      ...state,
      bookedBy: userEmail,
      time: new Date().toLocaleString(),
      distance: state.distance || 'N/A',
      fare: state.fare || 'N/A',
      seatsLeft: state.seats - 1,
      status: "Active"

    };

    // 📦 Save to allBookings
    const allBookings = JSON.parse(localStorage.getItem('allBookings')) || [];
    localStorage.setItem('allBookings', JSON.stringify([...allBookings, booking]));

    // 📦 Save to studentBookings
    const studentBookings = JSON.parse(localStorage.getItem('studentBookings')) || [];
    localStorage.setItem('studentBookings', JSON.stringify([...studentBookings, booking]));

    // 🔄 Update driver seat count
    const allDrivers = JSON.parse(localStorage.getItem('drivers')) || [];
    const updatedDrivers = allDrivers.map(driver => {
      if (
        driver.name === state.name &&
        driver.from === state.from &&
        driver.to === state.to &&
        driver.seats > 0
      ) {
        return { ...driver, seats: driver.seats - 1 };
      }
      return driver;
    });
    localStorage.setItem('drivers', JSON.stringify(updatedDrivers));
  }, [state, navigate]);

  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h2>Booking Confirmed ✅</h2>
      <p><strong>Driver:</strong> {state?.name}</p>
      <p><strong>Route:</strong> {state?.from} → {state?.to}</p>
      <p><strong>Seats Remaining:</strong> {state?.seats - 1}</p>
      <p><strong>Fare:</strong> ₹{state?.fare || 'N/A'}</p>
      <p><strong>Distance:</strong> {state?.distance || 'N/A'} km</p>
      <button onClick={() => navigate('/student-history')}>View History</button>
    </div>
  );
}

export default BookRide;

