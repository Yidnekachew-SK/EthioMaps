export function CreatedUsersCard() {
    return (
        <div>
            <div className="icon"></div>
            <div>
                <p>Users created</p>
                <p></p>
                <p>All accounts created in this workspace</p>
            </div>
        </div>
    )
}

export function ActiveUsersCard() {
    return (
        <div>
            <div className="icon"></div>
            <div>
                <p>Active access</p>
                <p></p>
                <p>Users who can sign in</p>
            </div>
        </div>
    )
}

export function LoggedUsersCard() {
    return (
        <div>
            <div className="icon"></div>
            <div>
                <p>Logged in users</p>
                <p></p>
                <p>Unique users who logged in today</p>
            </div>
        </div>
    )
}

