import { useOutletContext } from "react-router";
import { Plus } from 'lucide-react';

function WelcomeHeader({display, setDisplay}) {
    const {user} = useOutletContext();

    return (
        <div className="welcomeHeader">
            <div>
                <p>
                    { display === "overview" ? "SuperAdmin Dashboard" : "" }
                </p>
                <p className='bigText'>
                    {display === "overview" && `Welcome back, ${user?.name}`}
                    {display === "users" && "User Management"}
                    {display === "logs" && "Activity Log"}
                    {display === "createUser" && "Create User"}
                </p>
                <p>
                    {display === "overview" && "Manage user access and review recent activity."}
                    {display === "users" && "View accounts, check their status and manage workspace access."}
                    {display === "logs" && "Review sign-ins, activity and changes to user accounts."}
                    {display === "createUser" && "Set up an account and choose what the user can access."}
                </p>
            </div>
            { (display === "users" || display === "overview") && 
                <button type="button" className='createUserButton'
                    onClick={() => setDisplay("createUser")}><Plus /> Create new user</button> }
        </div>
    )
}

export default WelcomeHeader