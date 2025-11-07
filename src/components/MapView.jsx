import React, { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const defaultIcon = L.icon({
    iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
});

function FlyToLocation({ emplacement }) {
    const map = useMap();

    useEffect(() => {
        if (emplacement) {
            map.flyTo([emplacement.latitude, emplacement.longitude], 14); // zoom to point
        }
    }, [emplacement, map]);

    return null;
}

function MapView({ emplacements, selected }) {
    return (
        <MapContainer
            center={[31.7917, -7.0926]} // Morocco default center
            zoom={6}
            style={{ height: "400px", width: "100%" }}
        >
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

            {emplacements.map((emp) => (
                <Marker
                    key={emp.id}
                    position={[emp.latitude, emp.longitude]}
                    icon={defaultIcon}
                >
                    <Popup>
                        <b>{emp.nom_emplacement}</b><br />
                        {emp.address}<br />
                        {emp.description}<br />
                        <a
                            href={`https://www.google.com/maps?q=${emp.latitude},${emp.longitude}`}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Voir sur Google Maps
                        </a>
                    </Popup>
                </Marker>
            ))}

            {selected && <FlyToLocation emplacement={selected} />}
        </MapContainer>
    );
}

export default MapView;
