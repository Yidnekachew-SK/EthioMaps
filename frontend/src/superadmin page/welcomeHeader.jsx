function WelcomeHeader() {
    return (
        <div className="welcomeHeader">
            <div>
                <p>SuperAdmin Dashboard</p>
                <p>Welcome back, </p>
                <p>Manage user access and review recent activity.</p>
            </div>
            <button type="button">Create new user</button>
        </div>
    )
}

export default WelcomeHeader