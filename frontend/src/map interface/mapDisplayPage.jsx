import { useState } from 'react';
import { Funnel, Share, Download } from 'lucide-react';
import Header from './header';
import Sidebar from './sidebar';
import '../styles/mapPageStyles.css';

function MapDisplayPage() {
    const [currentDisplay, setCurrentDisplay] = useState("Map");
    return (
        <>
            <div className="displayPage">
                <Header display = {currentDisplay} setDisplay = {setCurrentDisplay}/>
                <div className="mainDisplaySection">
                    <Sidebar />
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
                        <div className='mapDisplay'></div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default MapDisplayPage