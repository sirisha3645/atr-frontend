import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { Polyline } from 'react-leaflet';


function SimpleMap({ fromCoords, toCoords }) {
  const center = fromCoords || [13.6288, 79.4192]; // Default center

  const routeLine = fromCoords && toCoords ? [fromCoords, toCoords] : null;

  return (
    <MapContainer center={center} zoom={13} style={{ height: '400px', width: '100%' }}>
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="© OpenStreetMap contributors"
      />

      {fromCoords && (
        <Marker position={fromCoords}>
          <Popup>Pickup Point</Popup>
        </Marker>
      )}
      {toCoords && (
        <Marker position={toCoords}>
          <Popup>Drop Point</Popup>
        </Marker>
      )}

      {routeLine && (
        <Polyline positions={routeLine} color="blue" />
      )}
    </MapContainer>
  );
}
