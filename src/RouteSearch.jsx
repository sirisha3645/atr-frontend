import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SimpleMap from './SimpleMap'; // ✅ Import the map

// ✅ Location coordinates for mapping
const locationCoords = {
  "MBU Main Gate": [13.6288, 79.4192],
  "Tirupati": [13.6289, 79.4195],
  "Library": [13.6275, 79.4180],
  "Phoenix Mall": [13.6350, 79.4200],
  "Canteen Area": [13.6260, 79.4170],
  "Bus Stand": [13.6300, 79.4210],
};

// ✅ Distance calculation function
function calculateDistance(coord1, coord2) {
  const toRad = (value) => (value * Math.PI) / 180;
  const [lat1, lon1] = coord1;
  const [lat2, lon2] = coord2;

  const R = 6371; // Radius of Earth in km
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return (R * c).toFixed(2); // Distance in km
}

function RouteSearch() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ from: '', to: '' });
  const [results, setResults] = useState([]);
  const [mapPoints, setMapPoints] = useState({ from: null, to: null });
  const [distance, setDistance] = useState(null);
  const [fare, setFare] = useState(null); // ✅ Declare fare state

  const allDrivers = [
    { name: "Ravi", from: "MBU Main Gate", to: "Tirupati", seats: 3 },
    { name: "Kiran", from: "Library", to: "Phoenix Mall", seats: 2 },
    { name: "Suresh", from: "Canteen Area", to: "Bus Stand", seats: 4 },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSearch = (e) => {
    e.preventDefault();

    const matches = allDrivers.filter(driver =>
      driver.from === formData.from && driver.to === formData.to
    );
    setResults(matches);

    const fromCoords = locationCoords[formData.from];
    const toCoords = locationCoords[formData.to];
    setMapPoints({ from: fromCoords, to: toCoords });

    if (fromCoords && toCoords) {
      const dist = calculateDistance(fromCoords, toCoords);
      setDistance(dist);

      const ratePerKm = 10; // ₹10 per km
      const totalFare = (dist * ratePerKm).toFixed(2);
      setFare(totalFare);
    } else {
      setDistance(null);
      setFare(null);
    }
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Search Route</h2>
      <form onSubmit={handleSearch} style={{ marginBottom: '1rem' }}>
        <input
          name="from"
          placeholder="From Location"
          onChange={handleChange}
          required
          style={{ marginRight: '1rem', padding: '0.5rem' }}
        />
        <input
          name="to"
          placeholder="To Location"
          onChange={handleChange}
          required
          style={{ marginRight: '1rem', padding: '0.5rem' }}
        />
        <button type="submit" style={{ padding: '0.5rem 1rem' }}>Search</button>
      </form>

      {distance && (
        <p><strong>Estimated Distance:</strong> {distance} km</p>
      )}
      {fare && (
        <p><strong>Estimated Fare:</strong> ₹{fare}</p>
      )}

      {results.map((driver, index) => (
        <div key={index} style={{ marginBottom: '1rem', border: '1px solid #ccc', padding: '1rem' }}>
          <h3>{driver.name}</h3>
          <p>From: {driver.from}</p>
          <p>To: {driver.to}</p>
          <p>Seats: {driver.seats}</p>
          <button onClick={() => navigate('/book', { state: driver })}>Book Now</button>
        </div>
      ))}

      {/* ✅ Show dynamic map */}
      <SimpleMap fromCoords={mapPoints.from} toCoords={mapPoints.to} />
    </div>
  );
}

export default RouteSearch;



