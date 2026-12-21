import { useState } from "react";
import { useNavigate } from "react-router";
import UploadFile from "./upload";
import { RasterDataTable, VectorDataTable } from "./table";
import {X} from 'lucide-react';
import '../styles/dashboardStyles.css';

function Dashboard() {
    const [option, setOption] = useState("raster");
    const navigate = useNavigate();

    const handleClick = (data) => {
        setOption(data);
    };

    const handleLogout = () => {
        navigate("/");
    }

    return (
        <>
            <div className="dashboard">
                <div className="sidebar">
                    <h2>EthioMaps</h2>
                    <div className="menu">
                        <p>Data</p>
                        <div className="dataOptions">
                            <p className={`hover ${option === 'raster' ? 'selected' : ''}`}
                                onClick={() => handleClick('raster')}>Raster</p>
                            <p className={`hover ${option === 'vector' ? 'selected' : ''}`}
                                onClick={() => handleClick('vector')}>Vector</p>
                        </div>
                        
                        <button type="button" className="logoutButton" onClick={handleLogout}>Logout</button>
                    </div>
                </div>
                <div className="mainSection">
                    <div className="header">
                        <h3>
                            {option === "upload" && "Upload" }
                            {option === "raster" && "Raster Data" }
                            {option === "vector" && "Vector Data"}
                        </h3>
                    </div>
                    <div className="display">
                        <button type="button" className="uploadButton" 
                            onClick={() => handleClick('upload')}
                            disabled={option === "upload"}>Upload</button>
                        <div className="displaySection">
                            {option === "upload" && 
                                <div className="uploadSection">
                                    <X onClick={() => handleClick('raster')} className="closeIcon"/>
                                    <UploadFile />
                                </div>    
                            }
                            {option === "raster" && <RasterDataTable /> }
                            {option === "vector" && <VectorDataTable />}
                        </div>
                    </div> 
                </div>
                
            </div>
        </>
    )
}

export default Dashboard