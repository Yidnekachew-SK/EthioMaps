import { Plus } from 'lucide-react';

function WelcomeHeader({setDisplay}) {
    return (
        <div className="welcomeHeader">
            <div>
                <p>SuperAdmin Dashboard</p>
                <p className='bigText'>Welcome back, </p>
                <p>Manage user access and review recent activity.</p>
            </div>
            <button type="button" className='createUserButton'
                onClick={() => setDisplay("createUser")}><Plus /> Create new user</button>
        </div>
    )
}

export default WelcomeHeader