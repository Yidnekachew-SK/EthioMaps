function AdminSidebar({ActiveOption, setActiveOption}) {
    return (
        <>
            <div>
                <div className="icon"></div>
                <div>
                    <h4>EthioMaps</h4>
                    <p>Admin Console</p>
                </div>
            </div>
            <div>
                <div>
                    <p>Overview</p>
                </div>
                <div>
                    <p>User Management</p>
                </div>
                <div>
                    <p>Activity Log</p>
                </div>
            </div>
        </>
    )
}

export default AdminSidebar