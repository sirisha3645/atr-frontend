import React, { useEffect, useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';

function DriverDashboard() {
  const [bookings, setBookings] = useState([]);
  const [totalFare, setTotalFare] = useState(0);
  const [filterStatus, setFilterStatus] = useState("All");
  const navigate = useNavigate();

  const role = localStorage.getItem('userRole');
  const userName = localStorage.getItem('userName');

  if (role !== 'driver') {
    return <Navigate to="/login" />;
  }

  const fetchBookings = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/bookings/driver/${userName}`);
      const data = await res.json();
      setBookings(data);

      const earnings = data.reduce((sum, ride) => {
        const dist = parseFloat(ride.distance || 0);
        return sum + (ride.status !== "Cancelled" ? dist * 3 : 0);
      }, 0);
      setTotalFare(earnings.toFixed(2));
    } catch (err) {
      console.error("Failed to fetch bookings:", err);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, [userName]);

  const handleCompleteRide = async (bookingId) => {
    try {
      await fetch(`http://localhost:5000/api/bookings/status/${bookingId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: "Completed" })
      });
      fetchBookings();
    } catch (err) {
      console.error("Error completing ride:", err);
    }
  };

  const handleCancelRide = async (bookingId) => {
    try {
      await fetch(`http://localhost:5000/api/bookings/status/${bookingId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: "Cancelled" })
      });
      fetchBookings();
    } catch (err) {
      console.error("Error cancelling ride:", err);
    }
  };

  const handleRemoveRide = async (bookingId) => {
    if (!window.confirm("Are you sure you want to remove this ride?")) return;

    try {
      await fetch(`http://localhost:5000/api/bookings/${bookingId}`, {
        method: 'DELETE'
      });
      fetchBookings();
    } catch (err) {
      console.error("Error removing ride:", err);
    }
  };

  const totalRides = bookings.length;
  const cancelledRides = bookings.filter(b => b.status === "Cancelled").length;
  const completedRides = bookings.filter(b => b.status === "Completed").length;
  const activeRides = bookings.filter(b => b.status === "Active").length;
  const totalEarnings = bookings.reduce((sum, b) => {
    const dist = parseFloat(b.distance || 0);
    return sum + (b.status !== "Cancelled" ? dist * 3 : 0);
  }, 0).toFixed(2);

  const routeCount = {};
  bookings.forEach(b => {
    const key = `${b.from} → ${b.to}`;
    if (b.status !== "Cancelled") {
      routeCount[key] = (routeCount[key] || 0) + 1;
    }
  });
  const popularRoute = Object.entries(routeCount).sort((a, b) => b[1] - a[1])[0]?.[0] || "N/A";

  const filteredBookings = bookings.filter(ride => {
    return filterStatus === "All" || ride.status === filterStatus;
  });

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Welcome, {userName} 🚗</h2>

      <div style={{ marginBottom: '1rem' }}>
        <label><strong>Filter by Status:</strong></label>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          style={{ marginLeft: '0.5rem', padding: '0.3rem' }}
        >
          <option value="All">All</option>
          <option value="Active">Active</option>
          <option value="Completed">Completed</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </div>

      <div style={{ marginBottom: '2rem', background: '#eef', padding: '1rem', borderRadius: '8px' }}>
        <h3>📊 Ride Summary</h3>
        <p><strong>Total Rides:</strong> {totalRides}</p>
        <p><strong>Active:</strong> {activeRides}</p>
        <p><strong>Completed:</strong> {completedRides}</p>
        <p><strong>Cancelled:</strong> {cancelledRides}</p>
        <p><strong>Total Earnings:</strong> ₹{totalEarnings}</p>
        <p><strong>Most Popular Route:</strong> {popularRoute}</p>
      </div>

      <button
        onClick={() => {
          localStorage.clear();
          navigate('/login');
        }}
        style={{ marginBottom: '1rem', padding: '0.5rem 1rem' }}
      >
        Logout
      </button>

      {filteredBookings.length === 0 ? (
        <p>No bookings found for selected status.</p>
      ) : (
        filteredBookings.map((ride) => (
          <div key={ride._id} style={{ marginBottom: '1rem', border: '1px solid #ccc', padding: '1rem' }}>
            <p><strong>Booked By:</strong> {ride.bookedBy}</p>
            <p><strong>Route:</strong> {ride.from} → {ride.to}</p>
            <p><strong>Time:</strong> {ride.time}</p>
            <p><strong>Distance:</strong> {ride.distance || 'N/A'} km</p>
            <p><strong>Fare:</strong> ₹{ride.fare || 'N/A'}</p>
            <p><strong>Seats Left:</strong> {ride.seatsLeft || 'N/A'}</p>
            <p><strong>Status:</strong> {ride.status || 'Active'}</p>

            {ride.status === "Active" && (
              <>
                <button
                  onClick={() => handleCompleteRide(ride._id)}
                  style={{ marginTop: '0.5rem', marginRight: '0.5rem' }}
                >
                  Mark as Completed
                </button>
                <button
                  onClick={() => handleCancelRide(ride._id)}
                  style={{ marginTop: '0.5rem', marginRight: '0.5rem', backgroundColor: '#fdd' }}
                >
                  Cancel Ride
                </button>
              </>
            )}

            <button
              onClick={() => handleRemoveRide(ride._id)}
              style={{ marginTop: '0.5rem' }}
            >
              Remove Ride
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default DriverDashboard;

