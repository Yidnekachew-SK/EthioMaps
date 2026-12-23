import { Link } from "react-router";
import { Map } from 'lucide-react';
import { useNavigate, useOutletContext } from "react-router";

function Header({display, setDisplay}) {
    const {setUser, isLoggedIn} = useOutletContext();
    const navigate = useNavigate();

    const HandleLogout = () => {
        localStorage.removeItem("token");
        setUser(null);
        navigate("/");
    }

    return (
        <div className="headerSection">
            <div className="pageTitle">
                <div className="icon headerIcon"><Map /></div>
                <h2>EthioMaps</h2>
            </div>

            <div className='headerNavigation'>
                <div className='headerOptions'>
                    <p onClick={() => setDisplay('Map')} className={display === 'Map' ? 'active' : undefined} >
                        Explore Map
                    </p>
                    <p onClick={() => setDisplay('Collection')} className={display === 'Collection' ? 'active' : ''} >
                        Collections
                    </p>
                    <p onClick={() => setDisplay('About')} className={display === 'About' ? 'active' : ''} >
                        About the atlas
                    </p>
                </div>
                { !isLoggedIn ?
                    <Link to="/login" className="mapPageLink" >Login</Link> :
                    <Link to="/" onClick={HandleLogout} className="mapPageLink">Logout</Link>
                }
            </div>
        </div>
    )
}

export default Header