import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import {useLocation} from "react-router-dom";

function EventMaps()
{
    const { state: event } = useLocation();

    const position = event.eventPosition?.length === 2  ? [event.eventPosition[1], event.eventPosition[0]] : [ 0, 0 ];

    return (
        <div className={'grid grid-cols-5 gap-2 overflow-auto h-72 pt-4'}>
            <div className="col-span-5 h-full">
                <MapContainer center={position} zoom={13} style={{height: '100%', width: '100%'}}>
                    <TileLayer
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    />
                    <Marker position={position}>
                        <Popup>
                            Ici se trouve la sortie.
                        </Popup>
                    </Marker>
                </MapContainer>
            </div>
        </div>
    )
}

export default EventMaps