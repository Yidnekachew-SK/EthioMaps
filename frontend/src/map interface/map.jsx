import { useEffect, useState } from 'react';
import { MapContainer, GeoJSON, LayersControl } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import GeoTiffLayer from './geoTiffLayer';

function MapDisplay({ layers = [] }) {
    const [baseMapData, setBaseMapData] = useState(null);
    const [baseMapError, setBaseMapError] = useState("");

    useEffect(() => {
        const fetchBaseMap = async () => {
            try {
                const response = await fetch('/data/layer0.geojson');

                if (!response.ok) {
                    throw new Error("Failed to load Ethiopia base map.");
                }

                const data = await response.json();

                if (data.type !== "FeatureCollection" || !Array.isArray(data.features)
                ) {
                    throw new Error("Invalid Ethiopia base map GeoJSON.");
                }

                setBaseMapData(data);

            } catch (error) {
                console.error("Base map error:", error);
                setBaseMapError(error.message);
            }
        };

        fetchBaseMap();
    }, []);

    const baseMapStyle = {
        color: "#333333",
        weight: 2,
        fillColor: "#e5e5e5",
        fillOpacity: 0.15
    };

    const layerStyle = {
        color: "#1677ff",
        weight: 2,
        fillColor: "#1677ff",
        fillOpacity: 0.3
    };

    return (
        <>
            {baseMapError && (
                <p className="mapError">{baseMapError}</p>
            )}

            <MapContainer
                center={[9.145, 40.4896]}
                zoom={6}
                minZoom={5}
                maxZoom={18}
                className="leafletMap"
                style={{ height: "100%", width: "100%" }}
            >

                {baseMapData && (
                    <GeoJSON key="ethiopia-base-map" data={baseMapData} style={baseMapStyle} />
                )}

                <LayersControl position="topright">
                    {layers?.map(layer => {
                        if (layer.type === "geojson") {
                            return (
                                <GeoJSON
                                    key={layer.tableName}
                                    data={layer.data}
                                    style={layerStyle}
                                />
                            );
                        }

                        if (layer.type === "geotiff") {
                            return (
                                <GeoTiffLayer
                                    key={layer.id}
                                    url={layer.url}
                                />
                            );
                        }

                        return null;
                    })}
                </LayersControl>

            </MapContainer>

        </>
    );
}

export default MapDisplay;