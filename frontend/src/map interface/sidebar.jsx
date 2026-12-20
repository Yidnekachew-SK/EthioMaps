import { useState } from 'react';
import { Layers, CloudSunRain, Road, Droplets, Castle, Menu, RotateCcw, ChevronDown, ChevronUp } from 'lucide-react';
import CategoryOptions from './categoryOptions';
import LayerSearch from './layerSearch';

function Sidebar({onOptionSelect, selectedLayers, loadingLayer}) {
    const [visibleOption, setVisibleOption] = useState('adminstration');
    const [searchResultVisibility, setSearchResultVisibility] = useState(false);

    const HandleVisibility = (option) => {
        setVisibleOption(option);
    }

    return (
        <div className="sidebarSection" onClick={() => setSearchResultVisibility(false)}>
            <LayerSearch searchResultVisibility={searchResultVisibility} 
                setSearchResultVisibility={setSearchResultVisibility} onSelect={onOptionSelect} />
            <div>
                <p className='mapCategoriesText' >Map Categories</p>
                <div className='categoryContainer'>
                    <div className='category'>
                        <div>
                            <div className='icon icon1'><Layers /></div>
                            <div className='categoryDescription'>
                                <div>
                                    <p className='categoryTitle'>Adminstration</p>
                                    <p className='extraCategoryDescription'>Regions & Zones</p>
                                </div>
                                { visibleOption === 'adminstration' ? 
                                    <ChevronUp onClick={() => HandleVisibility('null')} className='dropdownButton' /> :
                                    <ChevronDown onClick={() => HandleVisibility('adminstration')} className='dropdownButton' />
                                }
                            </div>
                        </div>
                        { visibleOption === 'adminstration' && 
                            <CategoryOptions name="Adminstration"
                                options={['Regions', 'Zones', 'Cities']} className="categoryOptions" 
                                onOptionSelect={onOptionSelect} selectedLayers={selectedLayers}
                                loadingLayer={loadingLayer} />
                        }
                    </div>
                    <div className='category'>
                        <div>
                            <div className='icon icon2'><CloudSunRain /></div>
                            <div className='categoryDescription'>
                                <div>
                                    <p className='categoryTitle'>Climate</p>
                                    <p>Rainfall & Temprature</p>
                                </div>
                                { visibleOption === 'climate' ? 
                                    <ChevronUp onClick={() => HandleVisibility('null')} className='dropdownButton' /> :
                                    <ChevronDown onClick={() => HandleVisibility('climate')} className='dropdownButton' />
                                }
                            </div>
                        </div>
                        { visibleOption === 'climate' && 
                            <CategoryOptions name="Climate"
                                options={['Temprature', 'Rainfall']} className="categoryOptions" 
                                onOptionSelect={onOptionSelect} selectedLayers={selectedLayers} loadingLayer={loadingLayer}/>
                        }
                    </div>
                    <div className='category'>
                        <div>
                            <div className='icon icon3'><Road /></div>
                            <div className='categoryDescription'>
                                <div>
                                    <p className='categoryTitle'>Roads</p>
                                    <p>Roads & Connections</p>
                                </div>
                                { visibleOption === 'road' ? 
                                    <ChevronUp onClick={() => HandleVisibility('null')} className='dropdownButton' /> :
                                    <ChevronDown onClick={() => HandleVisibility('road')} className='dropdownButton' />
                                }
                            </div>
                        </div>
                        { visibleOption === 'road' && 
                            <CategoryOptions name="Roads"
                                options={['Roads', 'Railroads']} className="categoryOptions" 
                                onOptionSelect={onOptionSelect} selectedLayers={selectedLayers} loadingLayer={loadingLayer} />
                        }
                    </div>
                    <div className='category'>
                        <div>
                            <div className='icon icon4'><Droplets /></div>
                            <div className='categoryDescription'>
                                <div>
                                    <p className='categoryTitle'>Water Bodies</p>
                                    <p>Rivers & Lakes</p>
                                </div>
                                { visibleOption === 'water' ? 
                                    <ChevronUp onClick={() => HandleVisibility('null')} className='dropdownButton' /> :
                                    <ChevronDown onClick={() => HandleVisibility('water')} className='dropdownButton' />
                                }
                            </div>
                        </div>
                        { visibleOption === 'water' && 
                            <CategoryOptions name="WaterBody"
                                options={['Rivers', 'Lakes']} className="categoryOptions" 
                                onOptionSelect={onOptionSelect} selectedLayers={selectedLayers} loadingLayer={loadingLayer} />
                        }
                    </div>
                    <div className='category'>
                        <div>
                            <div className='icon icon5'><Castle /></div>
                            <div className='categoryDescription'>
                                <div>
                                    <p className='categoryTitle'>Heritage Sites</p>
                                    <p>Culture & Heritage</p>
                                </div>
                                { visibleOption === 'heritage' ? 
                                    <ChevronUp onClick={() => HandleVisibility('null')} className='dropdownButton' /> :
                                    <ChevronDown onClick={() => HandleVisibility('heritage')} className='dropdownButton' />
                                }
                            </div>
                        </div>
                        { visibleOption === 'heritage' && 
                            <CategoryOptions name="Heritage"
                                options={['UNESCO sites', 'National Parks', 'Tourist sites']}
                                className="categoryOptions" onOptionSelect={onOptionSelect} selectedLayers={selectedLayers} 
                                loadingLayer={loadingLayer}/>
                        }
                    </div>
                    <div className='category'>
                        <div>
                            <div className='icon icon6'><Menu /></div>
                            <div className='categoryDescription'>
                                <div>
                                    <p className='categoryTitle'>Others</p>
                                    <p>Land cover & Others</p>
                                </div>
                                { visibleOption === 'other' ? 
                                    <ChevronUp onClick={() => HandleVisibility('null')} className='dropdownButton' /> :
                                    <ChevronDown onClick={() => HandleVisibility('other')} className='dropdownButton' />
                                    
                                }
                            </div>
                        </div>
                        { visibleOption === 'other' && 
                            <CategoryOptions name="Others"
                                options={['LandCover', 'Population', 'Altitude']} className="categoryOptions" 
                                onOptionSelect={onOptionSelect} selectedLayers={selectedLayers} loadingLayer={loadingLayer} />
                        }
                    </div>
                </div>
            </div>
                <button type="button" className='resetButton'><RotateCcw />Reset Categories</button>
        </div>
    )
}

export default Sidebar