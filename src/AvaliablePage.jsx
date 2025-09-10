import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { GoogleMap, Marker, useJsApiLoader } from '@react-google-maps/api';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function AvailablePage() {
  const location = useLocation();
  const booking = location.state;

  const [autos, setAutos] = useState([]);
  const [pickup, setPickup] = useState(null);
  const [drop, setDrop] = useState(null);
  const [loading, setLoading] = useState(true);

  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: 'YOUR_API_KEY' // Replace with your actual key
  });

  useEffect(() => {
    if (booking) {
      const locationMap = {
        Vijayawada: { lat: 16.3067, lng: 80.4365 },
        Guntur: { lat: 16.5062, lng: 80.6480 },
        Tirupati: { lat: 13.6288, lng: 79.4192 },
        Rajahmundry: { lat: 17.0005, lng: 81.8040 },
        MBU: { lat: 13.6500, lng: 79.4200 }
      };

      setPickup(locationMap[booking.pickup]);
      setDrop(locationMap[booking.drop]);
    }
  }, [booking]);

  const haversineDistance = (coord1, coord2) => {
    const toRad = (value) => (value * Math.PI) / 180;
    const R = 6371;
    const dLat = toRad(coord2.lat - coord1.lat);
    const dLng = toRad(coord2.lng - coord1.lng);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(coord1.lat)) *
      Math.cos(toRad(coord2.lat)) *
      Math.sin(dLng / 2) ** 2;
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  useEffect(() => {
    setLoading(true);
    fetch('http://localhost:5000/available-bookings')
      .then(res => res.json())
      .then(data => {
        if (pickup) {
          const nearby = data.filter(auto => {
            const distance = haversineDistance(pickup, auto.location);
            return distance <= 5;
          });
          setAutos(nearby);
        } else {
          setAutos(data);
        }
      })
      .catch(err => {
        console.error("Failed to fetch autos:", err);
        toast.error("Failed to load autos. Please try again.");
      })
      .finally(() => setLoading(false));
  }, [pickup]);

  const calculateFare = () => {
    if (!pickup || !drop) return 0;
    const distance = haversineDistance(pickup, drop);
    const baseFare = 30;
    const perKmRate = 10;
    const surgeMultiplier = 1.2;
    return Math.round(baseFare + (distance * perKmRate * surgeMultiplier));
  };

  return (
    <div className="available-page" style={{ maxWidth: '600px', margin: '0 auto', padding: '1rem', fontFamily: 'Segoe UI' }}>
      <h2>Available Autos</h2>

      {booking && (
        <div style={{ marginBottom: '1rem' }}>
          <p><strong>Name:</strong> {booking.name}</p>
          <p><strong>Pickup:</strong> {booking.pickup}</p>
          <p><strong>Drop:</strong> {booking.drop}</p>
          <p><strong>Date:</strong> {booking.date}</p>
          <p><strong>Time:</strong> {booking.time}</p>
        </div>
      )}

      {loading ? (
        <p>Loading available autos...</p>
      ) : (
        <ul>
          {autos.map((auto, index) => (
            <li key={index}>
              Driver: {auto.name} | ETA: {auto.eta} mins | Distance: {pickup ? haversineDistance(pickup, auto.location).toFixed(2) + ' km' : '...'}
            </li>
          ))}
        </ul>
      )}

      {pickup && drop && (
        <>
          <p style={{ marginTop: '1rem' }}>
            <strong>Distance:</strong> {haversineDistance(pickup, drop).toFixed(2)} km
          </p>
          <p><strong>Estimated Fare:</strong> ₹{calculateFare()}</p>
        </>
      )}

      {isLoaded && pickup && drop && (
        <GoogleMap
          center={pickup}
          zoom={12}
          mapContainerStyle={{ width: '100%', height: '300px', marginTop: '2rem' }}
        >
          <Marker position={pickup} />
          <Marker position={drop} />
        </GoogleMap>
      )}

      <ToastContainer position="bottom-right" autoClose={3000} />
    </div>
  );
}

export default AvailablePage;



