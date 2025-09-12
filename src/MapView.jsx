import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

function MapView({ pickup, drop }) {
  return (
    <MapContainer center={[13.6288, 79.4192]} zoom={13} style={{ height: '400px', width: '100%' }}>
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; OpenStreetMap contributors"
      />
      {pickup && (
        <Marker position={pickup}>
          <Popup>Pickup Location</Popup>
        </Marker>
      )}
      {drop && (
        <Marker position={drop}>
          <Popup>Drop Location</Popup>
        </Marker>
      )}
    </MapContainer>
  );
}


export default MapView;
