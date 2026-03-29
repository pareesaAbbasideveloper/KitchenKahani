// MapPicker Component
import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom icon for the draggable marker
const createCustomIcon = () => {
  return L.divIcon({
    className: 'custom-pin',
    html: `
      <div style="
        background: #E03A3E;
        width: 30px;
        height: 30px;
        border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg);
        border: 3px solid white;
        box-shadow: 0 2px 10px rgba(0,0,0,0.3);
        position: relative;
      ">
        <div style="
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%) rotate(45deg);
          color: white;
          font-size: 14px;
          font-weight: bold;
        ">📍</div>
      </div>
    `,
    iconSize: [30, 30],
    iconAnchor: [15, 30],
  });
};

// Map click handler component
const MapClickHandler = ({ onLocationSelect }) => {
  useMapEvents({
    click(e) {
      onLocationSelect(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
};

const MapPicker = ({ 
  initialLat = 19.0760, 
  initialLng = 72.8777, 
  onLocationChange,
  height = '400px'
}) => {
  const [position, setPosition] = useState([initialLat, initialLng]);
  const [map, setMap] = useState(null);

  useEffect(() => {
    if (initialLat && initialLng) {
      setPosition([parseFloat(initialLat), parseFloat(initialLng)]);
    }
  }, [initialLat, initialLng]);

  const handleMapClick = (lat, lng) => {
    const newPosition = [lat, lng];
    setPosition(newPosition);
    if (onLocationChange) {
      onLocationChange(lat, lng);
    }
  };

  const handleMarkerDrag = (e) => {
    const marker = e.target;
    const newPosition = marker.getLatLng();
    setPosition([newPosition.lat, newPosition.lng]);
    if (onLocationChange) {
      onLocationChange(newPosition.lat, newPosition.lng);
    }
  };

  const detectCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          const newPosition = [latitude, longitude];
          setPosition(newPosition);
          if (onLocationChange) {
            onLocationChange(latitude, longitude);
          }
          if (map) {
            map.setView(newPosition, 15);
          }
        },
        (error) => {
          console.error('Error getting location:', error);
          alert('Unable to get your current location. Please allow location access or select manually on the map.');
        },
        {
          enableHighAccuracy: true,
          timeout: 15000,
          maximumAge: 600000
        }
      );
    } else {
      alert('Geolocation is not supported by this browser.');
    }
  };

  return (
    <div style={{ width: '100%', height, position: 'relative' }}>
      <div
        style={{
          position: 'absolute',
          top: '10px',
          right: '10px',
          zIndex: 1000,
          display: 'flex',
          flexDirection: 'column',
          gap: '10px'
        }}
      >
        <button
          onClick={detectCurrentLocation}
          style={{
            backgroundColor: '#F28C2B',
            color: 'white',
            border: 'none',
            padding: '10px 15px',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: '600',
            boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
            fontSize: '14px'
          }}
        >
          📍 My Location
        </button>
      </div>

      <MapContainer
        center={position}
        zoom={13}
        style={{ height: '100%', width: '100%', borderRadius: '12px' }}
        whenCreated={setMap}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        <MapClickHandler onLocationSelect={handleMapClick} />
        <Marker
          position={position}
          icon={createCustomIcon()}
          draggable={true}
          eventHandlers={{
            dragend: handleMarkerDrag
          }}
        >
          <Popup>
            <div style={{ textAlign: 'center' }}>
              <strong>Your Kitchen Location</strong><br />
              Lat: {position[0].toFixed(6)}<br />
              Lng: {position[1].toFixed(6)}
            </div>
          </Popup>
        </Marker>
      </MapContainer>

      <div style={{
        marginTop: '10px',
        padding: '12px',
        backgroundColor: '#f8f9fa',
        borderRadius: '8px',
        fontSize: '14px',
        color: '#6B7280'
      }}>
        <strong>How to set your location:</strong>
        <ul style={{ margin: '8px 0', paddingLeft: '20px' }}>
          <li>Click "My Location" to automatically detect your current location</li>
          <li>Click anywhere on the map to set the pin</li>
          <li>Drag the red pin to adjust the exact location</li>
        </ul>
        <div style={{ marginTop: '8px' }}>
          <strong>Current Coordinates:</strong> {position[0].toFixed(6)}, {position[1].toFixed(6)}
        </div>
      </div>
    </div>
  );
};

export default MapPicker;