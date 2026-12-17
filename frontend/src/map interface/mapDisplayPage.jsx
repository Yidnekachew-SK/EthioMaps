import { useState } from 'react';
import { Funnel, Share, Download } from 'lucide-react';
import Header from './header';
import Sidebar from './sidebar';
import '../styles/mapPageStyles.css';
import MapDisplay from './map';

function MapDisplayPage() {
    const [currentDisplay, setCurrentDisplay] = useState("Map");

    const [layers, setLayers] = useState([]);
    const [loadingLayer, setLoadingLayer] = useState(null);
    const [error, setError] = useState("");

    const tableNames = {
        "Regions": { name: "regions", type: "geojson" },
        "Zones": { name: "zones", type: "geojson" },
        "Cities": { name: "cities", type: "geojson" },
        //"Temprature": "temperature",
        //"Rainfall": "rainfall",
        "Roads": { name: "roads", type: "geojson" },
        "Railroads": { name: "railroads", type: "geojson" },
        "Rivers": { name: "rivers", type: "geojson" },
        "Lakes": { name: "lakes", type: "geojson" },
        //"UNESCO sites": "unesco_sites",
        //"National Parks": "national_parks",
        //"Tourist sites": "tourist_sites",
        "Land cover": { prefix: "landcover", type: "geotiff" },
        "Population": { prefix: "population", type: "geotiff" },
        "Altitude": { prefix: "altitude", type: "geotiff" }
    };

    
    const HandleOptionSelect = async (option, isChecked) => {
        const config = tableNames[option];

        if (!config) {
            setError(`No configuration for ${option}.`);
            console.error("Layer configuration not found:", option);
            return;
        }
        setError("");

        if (!isChecked) {
            setLayers(previous => previous.filter(layer => layer.name !== option));
            return;
        }

        try {
            setLoadingLayer(option);

            if (config.type === "geojson") {
                const response = await fetch(`http://localhost:3000/map/mapData/${encodeURIComponent(config.name)}`);

                const result = await response.json();

                if (!response.ok) {
                    throw new Error(result.message || "Failed to load GeoJSON");
                }

                setLayers(previous => {
                    if (previous.some(layer => layer.name === option)) {
                        return previous;
                    }

                    return [ ...previous,
                        {
                            type: "geojson",
                            name: option,
                            tableName: config.name,
                            data: result.data
                        }
                    ];
                });
            }

            else if (config.type === "geotiff") {
                const response = await fetch('http://localhost:3000/files/tiff');

                const result = await response.json();

                if (!response.ok) {
                    throw new Error(result.message || "Failed to retrieve TIFF files");
                }

                const prefix = config.prefix.toLowerCase();

                const tiffFile = result.find(file => {
                    const filename = file.filePath.split(/[\\/]/).pop().toLowerCase();

                    return filename.startsWith(prefix + "-");
                });

                if (!tiffFile) {
                    throw new Error(`No TIFF file found beginning with ${prefix}`);
                }

                const filePath = tiffFile.filePath.replace(/\\/g, "/");

                setLayers(previous => {
                    if (previous.some(layer => layer.name === option)) {
                        return previous;
                    }

                    return [ ...previous,
                        {
                            type: "geotiff",
                            name: option,
                            id: tiffFile.id,
                            url: `http://localhost:3000/${filePath}`
                        }
                    ];
                });
            }

        } catch (error) {
            console.error("Layer loading error:", error);
            alert(error.message);
        } finally {
            setLoadingLayer(null);
        }
    };


    return (
        <>
            <div className="displayPage">
                <Header display = {currentDisplay} setDisplay = {setCurrentDisplay}/>
                <div className="mainDisplaySection">
                    <Sidebar onOptionSelect={HandleOptionSelect}
                        selectedLayers={layers.map(layer => layer.name)} loadingLayer={loadingLayer} 
                    />
                    <div className="mapSection">
                        <div className='mapSectionHeader'>
                            <h4>Explore Ethiopia</h4>
                            <p className="mapSectionInfo">Discover the landscapes, connections and stories that shape the nation.</p>

                            <div className='mapTools'>
                                <input type="text" name="search" placeholder='Search a place, region or coordinate...'/>
                                <div className='options'>
                                    <div>
                                        <Funnel />
                                        <p>Filter</p>
                                    </div>
                                    <div>
                                        <Share />
                                        <p>Share</p>
                                    </div>
                                    <div>
                                        <Download />
                                        <p>Export Map</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className='mapDisplay'>
                            {error && ( <p className="mapError">{error}</p> )}
                            <MapDisplay layers={layers}/>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default MapDisplayPage