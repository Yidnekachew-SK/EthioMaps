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
        "Regions": "regions",
        "Zones": "zones",
        "Cities": "cities",
        //"Temprature": "temperature",
        //"Rainfall": "rainfall",
        "Roads": "roads",
        "Railroads": "railroads",
        "Rivers": "rivers",
        "Lakes": "lakes",
        //"UNESCO sites": "unesco_sites",
        //"National Parks": "national_parks",
        //"Tourist sites": "tourist_sites",
        //"Land cover": "land_cover",
        //"Population": "population",
        //"Altitude": "altitude"
    };

    const HandleOptionSelect = async (option, isChecked) => {
        const tableName = tableNames[option];
        console.log("Selected option:", option);
        console.log("Checkbox checked:", isChecked);

        if (!tableName) {
            setError(`No database table configured for ${option}.`);
            return;
        }

        setError("");

        if (!isChecked) {
            setLayers(previous => previous.filter(layer => layer.name !== option));
            return;
        }

        if (layers.some(layer => layer.name === option)) { return }
        setLoadingLayer(option);

        try {
            const response = await fetch(`http://localhost:3000/map/mapData/${encodeURIComponent(tableName)}`);

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message || `Could not load ${option}.`
                );
            }

            if ( !result.data ||
                result.data.type !== "FeatureCollection" ||
                !Array.isArray(result.data.features)
            ) {
                throw new Error(`Invalid GeoJSON returned for ${option}.`);
            }

            setLayers(previous => {
                if (previous.some(layer => layer.name === option)) {
                    return previous;
                }

                return [...previous,
                    {
                        name: option,
                        tableName,
                        data: result.data
                    }
                ];
            });

        } catch (err) {
            console.error(`Error loading ${option}:`, err);
            setError(err.message);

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
                        <h4>Explore Ethiopia</h4>
                        <p>Discover the landscapes, connections and stories that shape the nation.</p>

                        <div className='mapTools'>
                            <input type="text" name="search" />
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