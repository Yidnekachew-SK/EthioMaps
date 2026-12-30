import { useState } from "react";
import AdminSidebar from "./adminSidebar";
import { ActiveUsersCard, CreatedUsersCard, LoggedUsersCard } from "./displayCards";
import { ActivityLogTable, CreatedUsersTable } from "./tables";
import WelcomeHeader from "./welcomeHeader";
import CreateUserForm from "./createUserForm";
import { MoveRight } from 'lucide-react';
import '../styles/superadminPageStyles.css';

function AdminDashboard() {
    const [currentDisplay, setCurrentDisplay] = useState("overview");

    return (
        <div className="adminPage">
            <AdminSidebar activeOption={currentDisplay} setActiveOption={setCurrentDisplay} />
            <div className="mainSection">
                <WelcomeHeader display={currentDisplay} setDisplay={setCurrentDisplay} />
                {currentDisplay === "overview" &&
                    <div className="displayCards">
                        <CreatedUsersCard />
                        <ActiveUsersCard />
                        <LoggedUsersCard />
                    </div>
                }
                <div className="display-section">
                    {currentDisplay === "overview" && (
                        <div className="overviewSection">
                            <div className="userOverview">
                                <div>
                                    <div className="overviewDescription">
                                        <p>Created users</p>
                                        <p>Review accounts created in this workspace and manage their access.</p>
                                    </div>
                                    <p className="viewAllButton" onClick={() => setCurrentDisplay("users")}>
                                        View all users <MoveRight /></p>
                                </div>
                                <CreatedUsersTable isOverview={true} />
                            </div>
                            <div className="logOverview">
                                <div>
                                    <div className="overviewDescription">
                                        <p>Activity log</p>
                                        <p>See recent activity and changes to user accounts.</p>
                                    </div>
                                    <p className="viewAllButton" onClick={() => setCurrentDisplay("logs")}>
                                        View full log <MoveRight /></p>
                                </div>
                                <ActivityLogTable isOverview={true} />
                            </div>
                        </div>
                    )}

                    {currentDisplay === "users" && (
                        <div className="usersTableSection">
                            <div className="tableDescription">
                                <p>All users</p>
                                <p>Accounts created in this workspace.</p>
                            </div>
                            <CreatedUsersTable />
                        </div>
                    )}

                    {currentDisplay === "logs" && (
                        <div className="logsTableSection">
                            <div className="tableDescription">
                                <p>Recent events</p>
                                <p>Events are listed newest first.</p>
                            </div>
                            <ActivityLogTable />
                        </div>
                    )}

                    { currentDisplay === "createUser" && 
                        <div className="uploadFormSection">
                            <CreateUserForm setDisplay={setCurrentDisplay} />
                        </div>
                    }
                </div>
            </div>
        </div>
    )
}

export default AdminDashboard