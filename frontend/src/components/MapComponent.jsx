import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icons in Leaflet + React
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

const ChangeView = ({ center, zoom }) => {
    const map = useMap();
    map.setView(center, zoom);
    return null;
};

const MapComponent = ({ data }) => {
    // Center of Indonesia
    const defaultCenter = [-2.5489, 118.0149];
    const zoom = 5;

    // Mock coordinates for major cities if not provided in data
    const cityCoords = {
        'Jakarta': [-6.2088, 106.8456],
        'Surabaya': [-7.2575, 112.7521],
        'Bandung': [-6.9175, 107.6191],
        'Medan': [3.5952, 98.6722],
        'Semarang': [-6.9932, 110.4203],
        'Makassar': [-5.1476, 119.4327],
    };

    return (
        <div className="h-96 w-full rounded-2xl overflow-hidden border border-slate-200 shadow-inner bg-slate-100">
            <MapContainer center={defaultCenter} zoom={zoom} style={{ height: '100%', width: '100%' }}>
                <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                />
                <ChangeView center={defaultCenter} zoom={zoom} />
                {data.map((item, idx) => {
                    const pos = cityCoords[item.location] || defaultCenter;
                    return (
                        <Marker key={idx} position={pos}>
                            <Popup>
                                <div className="text-center font-sans">
                                    <div className="font-bold text-weather-blue-700">{item.location}</div>
                                    <div className="text-2xl font-black">{item.temperature}°C</div>
                                    <div className="text-xs text-slate-500">{item.condition}</div>
                                </div>
                            </Popup>
                        </Marker>
                    );
                })}
            </MapContainer>
        </div>
    );
};

export default MapComponent;
