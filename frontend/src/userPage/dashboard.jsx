import { useState } from "react";
import UploadFile from "./upload";
import { RasterDataTable, VectorDataTable } from "./table";
import '../styles/dashboardStyles.css';

function Dashboard() {
    const [option, setOption] = useState("upload");

    const handleClick = (data) => {
        setOption(data);
    };

    const handleLogout = () => {
        
    }

    return (
        <>
            <div className="dashboard">
                <div className="sidebar">
                    <h2>EthioMaps</h2>
                    <div className="menu">
                        <p className={`hover ${option === 'upload' ? 'selected' : ''}`}
                            onClick={() => handleClick('upload')}>Upload</p>
                        <p>Data</p>
                        <div className="dataOptions">
                            <p className={`hover ${option === 'raster' ? 'selected' : ''}`}
                                onClick={() => handleClick('raster')}>Raster</p>
                            <p className={`hover ${option === 'vector' ? 'selected' : ''}`}
                                onClick={() => handleClick('vector')}>Vector</p>
                        </div>
                        
                        <button type="button" className="logoutButton">Logout</button>
                    </div>
                </div>
                <div className="mainSection">
                    <div className="header">
                        <h3>
                            {option === "upload" && "" }
                            {option === "raster" && "Raster Data" }
                            {option === "vector" && "Vector Data"}
                        </h3>
                    </div>
                    <div className="displaySection">
                        {option === "upload" && <UploadFile /> }
                        {option === "raster" && <RasterDataTable /> }
                        {option === "vector" && <VectorDataTable />}
                    </div>
                </div>
                
            </div>
        </>
    )
}

export default Dashboard