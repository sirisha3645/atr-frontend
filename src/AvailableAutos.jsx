import React from 'react';
import { useNavigate } from 'react-router-dom';

function AvailableAutos() {
  const navigate = useNavigate();

  const autos = [
    { destination: "Tirupati", fare: 120, seats: 3, rating: 4.8 },
    { destination: "Railway Station", fare: 50, seats: 3, rating: 4.5 },
    { destination: "Bus Stand", fare: 40, seats: 4, rating: 4.0 },
    { destination: "Phoenix Mall", fare: 60, seats: 1, rating: 3.6 },
  ];

  const handleBook = (auto) => {
    navigate('/book', { state: auto });
  };

  return (
    <div>
      <h2>Available Autos</h2>
      {autos.map((auto, index) => (
        <div key={index} className="auto-card">
          <h3>{auto.destination}</h3>
          <p>Fare: ₹{auto.fare}</p>
          <p>Seats: {auto.seats}</p>
          <p>Rating: {auto.rating}</p>
          <button onClick={() => handleBook(auto)}>Book Now</button>
        </div>
      ))}
    </div>
  );
}

export default AvailableAutos;

