
import CategoryOptions from '../components/categoryOptions';
import '../styles/mapPageStyles.css';

function MapDisplayPage() {
    return (
        <>
            <div className="displayPage">
                <div className="headerSection">
                    <div>
                        <div></div>
                        <h2>EthioMaps</h2>
                    </div>

                    <div className='headerNavigation'>
                        <div className='headerOptions'>
                            <p>Explore Map</p>
                            <p>Collections</p>
                            <p>About the atlas</p>
                        </div>
                        <button type="button">Login</button>
                    </div>
                </div>
                <div className="mainDisplaySection">
                    <div className="sidebarSection">
                        <input type="text" name="findLayer" placeholder='Find a Layer' />
                        <div>
                            <p>Map Categories</p>
                            <div className='categoryContainer'>
                                <div className='category'>
                                    <div>
                                        <div className='icon icon1'></div>
                                        <div>
                                            <p>Adminstration</p>
                                            <p>Regions & Zones</p>
                                        </div>
                                    </div>
                                    <CategoryOptions name="Adminstration"
                                        options={['Regions', 'Zones', 'Cities']} className="categoryOptions" />
                                </div>
                                <div className='category'>
                                    <div>
                                        <div className='icon icon2'></div>
                                        <div>
                                            <p>Climate</p>
                                            <p>Rainfall & Temprature</p>
                                        </div>
                                    </div>
                                    <CategoryOptions name="Climate"
                                        options={['Temprature', 'Rainfall']} className="categoryOptions" />
                                </div>
                                <div className='category'>
                                    <div>
                                        <div className='icon icon3'></div>
                                        <div>
                                            <p>Roads</p>
                                            <p>Roads & Connections</p>
                                        </div>
                                    </div>
                                    <CategoryOptions name="Roads"
                                        options={['Roads', 'Railroads']} className="categoryOptions" />
                                </div>
                                <div className='category'>
                                    <div>
                                        <div className='icon icon4'></div>
                                        <div>
                                            <p>Water Bodies</p>
                                            <p>Rivers & Lakes</p>
                                        </div>
                                    </div>
                                    <CategoryOptions name="Water body"
                                        options={['Rivers', 'Lakes']} className="categoryOptions" />
                                </div>
                                <div className='category'>
                                    <div>
                                        <div className='icon icon5'></div>
                                        <div>
                                            <p>Heritage Sites</p>
                                            <p>Culture & Heritage</p>
                                        </div>
                                    </div>
                                    <CategoryOptions name="Heritage"
                                        options={['UNESCO sites', 'National Parks', 'Tourist sites']}
                                        className="categoryOptions" />
                                </div>
                                <div className='category'>
                                    <div>
                                        <div className='icon icon6'></div>
                                        <div>
                                            <p>Others</p>
                                            <p>Land cover & Others</p>
                                        </div>
                                    </div>
                                    <CategoryOptions name="Others"
                                        options={['Land cover', 'Population', 'Altitude']} className="categoryOptions" />
                                </div>
                            </div>
                        </div>
                        <div>
                            <button type="button">Reset Categories</button>
                        </div>
                    </div>
                    <div className="mapSection">
                        <h4>Explore Ethiopia</h4>
                        <p>Discover the landscapes, connections and stories that shape the nation.</p>

                        <div className='mapTools'>
                            <input type="text" name="search" />
                            <div className='options'>
                                <div>
                                    <p>Filter</p>
                                </div>
                                <div>
                                    <p>Share</p>
                                </div>
                                <div>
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