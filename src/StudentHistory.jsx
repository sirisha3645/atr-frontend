import React, { useEffect, useState } from 'react';

function StudentHistory() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const userEmail = localStorage.getItem('userEmail');
    const all = JSON.parse(localStorage.getItem('allBookings')) || [];
    const studentBookings = all.filter(b => b.bookedBy === userEmail);
    setBookings(studentBookings);
  }, []);

  const handleCancelBooking = (index) => {
    const updated = [...bookings];
    const cancelledRide = updated[index];

    if (!window.confirm("Cancel this booking?")) return;

    
    // 🟡 Mark status as "Cancelled"
    updated[index].status = "Cancelled";
    setBookings(updated);
    localStorage.setItem('studentBookings', JSON.stringify(updated));

    // 🔄 Update status in allBookings
    const all = JSON.parse(localStorage.getItem('allBookings')) || [];
    const newAll = all.map(b => {
      if (b.bookedBy === cancelledRide.bookedBy && b.time === cancelledRide.time) {
        return { ...b, status: "Cancelled" };
      }
      return b;
    });
    localStorage.setItem('allBookings', JSON.stringify(newAll));

    // 🔁 Restore seat count in drivers
    const drivers = JSON.parse(localStorage.getItem('drivers')) || [];
    const updatedDrivers = drivers.map(driver => {
      if (
        driver.name === cancelledRide.name &&
        driver.from === cancelledRide.from &&
        driver.to === cancelledRide.to
      ) {
        return { ...driver, seats: driver.seats + 1 };
      }
      return driver;
    });
    localStorage.setItem('drivers', JSON.stringify(updatedDrivers));
  };

  // 📊 Summary Calculations
  const totalRides = bookings.length;
  const cancelledRides = bookings.filter(b => b.status === "Cancelled").length;
  const activeRides = totalRides - cancelledRides;
  const totalFareSpent = bookings.reduce((sum, b) => {
    const fare = parseFloat(b.fare || 0);
    return sum + (b.status !== "Cancelled" ? fare : 0);
  }, 0).toFixed(2);

  const routeCount = {};
  bookings.forEach(b => {
    const key = `${b.from} → ${b.to}`;
    if (b.status !== "Cancelled") {
      routeCount[key] = (routeCount[key] || 0) + 1;
    }
  });
  const frequentRoute = Object.entries(routeCount).sort((a, b) => b[1] - a[1])[0]?.[0] || "N/A";

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Your Booking History 📚</h2>

      {/* 📈 Summary Section */}
      <div style={{ marginBottom: '2rem', background: '#f9f9f9', padding: '1rem', borderRadius: '8px' }}>
        <h3>📊 Ride Summary</h3>
        <p><strong>Total Rides:</strong> {totalRides}</p>
        <p><strong>Active:</strong> {activeRides}</p>
        <p><strong>Cancelled:</strong> {cancelledRides}</p>
        <p><strong>Total Fare Spent:</strong> ₹{totalFareSpent}</p>
        <p><strong>Most Frequent Route:</strong> {frequentRoute}</p>
      </div>

      {bookings.length === 0 ? (
        <p>No bookings found.</p>
      ) : (
        bookings.map((ride, index) => (
          <div key={index} style={{ marginBottom: '1rem', border: '1px solid #ccc', padding: '1rem' }}>
            <p><strong>Driver:</strong> {ride.name}</p>
            <p><strong>Route:</strong> {ride.from} → {ride.to}</p>
            <p><strong>Time:</strong> {ride.time}</p>
            <p><strong>Fare:</strong> ₹{ride.fare || 'N/A'}</p>
            <p><strong>Distance:</strong> {ride.distance || 'N/A'} km</p>
            <p><strong>Status:</strong> {ride.status || 'Active'}</p>

            {ride.status !== "Cancelled" && (
              <button
                onClick={() => handleCancelBooking(index)}
                style={{ marginTop: '0.5rem' }}
              >
                Cancel Booking
              </button>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default StudentHistory;




