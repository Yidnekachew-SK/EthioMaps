import { useState, useEffect } from "react";
import { useNavigate, useOutletContext, Link } from "react-router";
import UploadFile from "./upload";
import { RasterDataTable, VectorDataTable } from "./table";
import {X} from 'lucide-react';
import '../styles/dashboardStyles.css';

function Dashboard() {
    const [option, setOption] = useState("raster");
    const navigate = useNavigate();

    const {user, setUser, token, isLoggedIn} = useOutletContext();

    useEffect(() => {

        if (!token && !isLoggedIn) {
            navigate("/login", { replace: true });
        }
    }, [token, isLoggedIn, user]);

    const handleClick = (data) => {
        setOption(data);
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        setUser(null);
        navigate("/login");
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
                        <div className="dashboardDisplayLinks">
                            <Link to="/" className="goToMapLink" >Go to Map</Link>
                            <button type="button" className="uploadButton" 
                                onClick={() => handleClick('upload')}
                                disabled={option === "upload"}>Upload</button>
                        </div>
                        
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