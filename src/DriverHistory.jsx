import React, { useEffect, useState } from 'react';

function DriverHistory() {
  const [rides, setRides] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('driverRides')) || [];
    setRides(stored);
  }, []);

  return (
    <div>
      <h2>Driver Ride History</h2>
      {rides.length === 0 ? (
        <p>No rides found.</p>
      ) : (
        rides.map((ride, index) => (
          <div key={index}>
            <p><strong>Passenger:</strong> {ride.passengerName}</p>
            <p><strong>Route:</strong> {ride.from} → {ride.to}</p>
            <p><strong>Seats:</strong> {ride.seats}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default DriverHistory;

