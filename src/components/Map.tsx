import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import { type LatLngExpression, icon } from "leaflet";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

const defaultIcon = icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41], 
  iconAnchor: [12, 41], 
  popupAnchor: [1, -34], 
  shadowSize: [41, 41],
});

interface MapUpdaterProps {
  center: LatLngExpression;
}

function MapUpdater({ center }: MapUpdaterProps) {
  const map = useMap(); 
  map.setView(center, 13); 
  return null; 
}

interface MapProps {
  lat: number;
  lng: number;
}

function Map({ lat, lng }: MapProps) {
  const center: LatLngExpression = [lat, lng];

  return (
    <div className="map-container">
      <MapContainer
        center={center}
        zoom={13}
        scrollWheelZoom={false}
        style={{ height: "100%", width: "100%" }} 
        zoomControl={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={center} icon={defaultIcon}>
          <Popup>
            {lat.toFixed(4)}, {lng.toFixed(4)}
          </Popup>
        </Marker>
        <MapUpdater center={center} />
      </MapContainer>
    </div>
  );
}

export default Map;
