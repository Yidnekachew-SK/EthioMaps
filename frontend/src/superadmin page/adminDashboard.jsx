import { useState } from "react";
import AdminSidebar from "./adminSidebar";
import { ActiveUsersCard, CreatedUsersCard, LoggedUsersCard } from "./displayCards";
import { ActivityLogTable, CreatedUsersTable } from "./tables";
import WelcomeHeader from "./welcomeHeader";

function AdminDashboard() {
    const [currentDisplay, setCurrentDisplay] = useState("overview");

    return (
        <div>
            <AdminSidebar activeOption={currentDisplay} setActiveOption={setCurrentDisplay} />
            <div className="mainSection">
                <WelcomeHeader />
                <div className="displayCards">
                    <CreatedUsersCard />
                    <ActiveUsersCard />
                    <LoggedUsersCard />
                </div>
                <div>
                    {currentDisplay === "overview" && (
                        <>
                            <div>
                                <div>
                                    <div>
                                        <p>Created users</p>
                                        <p>Review accounts created in this workspace and manage their access.</p>
                                    </div>
                                    <p>view all users</p>
                                </div>
                                <CreatedUsersTable />
                            </div>
                            <div>
                                <div>
                                    <div>
                                        <p>Activity log</p>
                                        <p>See recent activity and changes to user accounts.</p>
                                    </div>
                                    <p>View full log</p>
                                </div>
                                <ActivityLogTable />
                            </div>
                        </>
                    )}

                    {currentDisplay === "users" && (
                        <>
                            <div>
                                <p>All users</p>
                                <p>Accounts created in this workspace.</p>
                            </div>
                            <CreatedUsersTable />
                        </>
                    )}

                    {currentDisplay === "logs" && (
                        <>
                            <div>
                                <p>Recent events</p>
                                <p>Events are listed newest first.</p>
                            </div>
                            <ActivityLogTable />
                        </>
                    )}
                </div>
            </div>
        </div>
    )
}

export default AdminDashboard