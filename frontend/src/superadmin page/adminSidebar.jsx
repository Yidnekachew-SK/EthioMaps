import { Map, LayoutGrid, UsersRound, SquareText } from 'lucide-react';
import { useNavigate, useOutletContext } from "react-router";

function AdminSidebar({activeOption, setActiveOption}) {
    const {setUser} = useOutletContext();
    const navigate = useNavigate();
    
    const HandleLogout = () => {
        localStorage.removeItem("token");
        setUser(null);
        navigate("/login");
    }

    return (
        <div className='admin-sidebar' >
            <div className='header-container'>
                <div className="icon admin-icon"><Map /></div>
                <div className='header-title'>
                    <h4>EthioMaps</h4>
                    <p>Admin Console</p>
                </div>
            </div>
            <div className='adminOptionsContainer'>
                <div className={`adminOptions ${activeOption === 'overview' ? 'activeOption' : ''}`}>
                    <LayoutGrid />
                    <p onClick={() => setActiveOption('overview')}>Overview</p>
                </div>
                <div className={`adminOptions ${activeOption === 'users' || activeOption == "createUser" ? 'activeOption' : ''}`}>
                    <UsersRound />
                    <p onClick={() => setActiveOption('users')}>User Management</p>
                </div>
                <div className={`adminOptions ${activeOption === 'logs' ? 'activeOption' : ''}`}>
                    <SquareText />
                    <p onClick={() => setActiveOption('logs')}>Activity Log</p>
                </div>
            </div>
            <button type="button" className="logoutButton" onClick={HandleLogout}>Logout</button>
        </div>
    )
}

export default AdminSidebar