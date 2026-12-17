import { Link } from "react-router";
import { Map } from 'lucide-react';

function Header({display, setDisplay}) {
    return (
        <div className="headerSection">
            <div className="pageTitle">
                <div className="icon headerIcon"><Map /></div>
                <h2>EthioMaps</h2>
            </div>

            <div className='headerNavigation'>
                <div className='headerOptions'>
                    <p onClick={() => setDisplay('Map')}>Explore Map</p>
                    <p onClick={() => setDisplay('Collection')}>Collections</p>
                    <p onClick={() => setDisplay('About')}>About the atlas</p>
                </div>
                <Link to="/" className="loginLink" >Login</Link>
            </div>
        </div>
    )
}

export default Header