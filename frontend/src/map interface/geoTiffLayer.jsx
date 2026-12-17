import { useEffect } from "react";
import { useMap } from "react-leaflet";
import parseGeoraster from "georaster";
import GeoRasterLayer from "georaster-layer-for-leaflet";

function GeoTiffLayer({ url }) {
    const map = useMap();

    useEffect(() => {
        let rasterLayer;
        let cancelled = false;

        const loadRaster = async () => {
            try {
                const response = await fetch(url);

                if (!response.ok) {
                    throw new Error("Failed to load TIFF file");
                }

                const buffer = await response.arrayBuffer();
                const georaster = await parseGeoraster(buffer);

                if (georaster.projection === 32767) {
                    georaster.projection = 4326;
                }

                if (cancelled) return;

                rasterLayer = new GeoRasterLayer({
                    georaster,
                    opacity: 0.7,
                    resolution: 256
                });

                rasterLayer.addTo(map);

            } catch (error) {
                console.error("GeoTIFF error:", error);
            }
        };

        loadRaster();

        return () => {
            cancelled = true;

            if (rasterLayer) {
                map.removeLayer(rasterLayer);
            }
        };
    }, [map, url]);

    return null;
}

export default GeoTiffLayer;