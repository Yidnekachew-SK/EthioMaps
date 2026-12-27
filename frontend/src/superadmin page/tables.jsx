import { useState, useEffect } from "react";
import { useNavigate , useOutletContext } from "react-router";
import Button from "../components/button";

export function CreatedUsersTable() {
    const [usersData, setUsersData] = useState([]);
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(true);
    const [refresh, setRefresh] = useState(false);

    const {setUser, token, setToken, isLoggedIn, api} = useOutletContext();
    const navigate = useNavigate();

    useEffect(() => {
        if (!token) return;

        const fetchCreatedUsers = async () => {
            try {
                const response = await fetch(`${api}/admin/user`, {
                    headers: {Authorization: `Bearer ${token}`}
                });

                if (response.status === 401) {
                    localStorage.removeItem("token");
                    setToken(null);
                    setUser(null);
                    navigate("/login", { replace: true });
                    return;
                }

                if (!response.ok) {
                    throw new Error("Failed to fetch Created users Info");
                }

                const data = await response.json();
                setUsersData(data);
            } catch (err) {
                console.error("Error fetching created users:", err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchCreatedUsers();
    }, [refresh, token, isLoggedIn]);

    if (loading) { return <p>Loading GeoTIFF files information...</p>; }
    if (error) { return <p style={{ color: "red" }}>{error}</p>; }

    return (
        <>
            {usersData.length === 0 ? (
                <p>No created users.</p>
            ) : (
                <table>
                    <thead>
                        <tr>
                            <th>User</th>
                            <th>Username</th>
                            <th>Role</th>
                            <th>Created on</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {usersData.map((data) => (
                            <tr key={data.id}>
                                <td>{data.name}</td>
                                <td>{data.username}</td>
                                <td>{data.role}</td>
                                <td>{new Date(data.createdAt).toLocaleString()}</td>
                                <td>{data.status}</td>
                                <td><Button key={data.id} type={'button'} name={'Revoke access'} />
                                </td>
                            </tr>
                        ))}
                    </tbody>

                </table>
            )}
        </>
    )
}

export function ActivityLogTable() {
    const [logData, setlogData] = useState([]);
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(true);
    const [refresh, setRefresh] = useState(false);

    const {setUser, token, setToken, isLoggedIn, api} = useOutletContext();
    const navigate = useNavigate();

    useEffect(() => {
        if (!token) return;

        const fetchActivityLogs = async () => {
            try {
                const response = await fetch(`${api}/admin/logs`, {
                    headers: {Authorization: `Bearer ${token}`}
                });

                if (response.status === 401) {
                    localStorage.removeItem("token");
                    setToken(null);
                    setUser(null);
                    navigate("/login", { replace: true });
                    return;
                }

                if (!response.ok) {
                    throw new Error("Failed to fetch activity logs Info");
                }

                const data = await response.json();
                setlogData(data);
            } catch (err) {
                console.error("Error fetching activity logs:", err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchActivityLogs();
    }, [refresh, token, isLoggedIn]);

    if (loading) { return <p>Loading Activity logs...</p>; }
    if (error) { return <p style={{ color: "red" }}>{error}</p>; }

    return (
        <>
            {logData.length === 0 ? (
                <p>No Activity log data.</p>
            ) : (
                <table>
                    <thead>
                        <tr>
                            <th>Activity</th>
                            <th>Performed by</th>
                            <th>target user</th>
                            <th>Table</th>
                            <th>Table row</th>
                            <th>Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {usersData.map((data) => (
                            <tr key={data.id}>
                                <td>{data.action}</td>
                                <td>{data.actor.name}</td>
                                <td>{data.targetUser.name}</td>
                                <td>{data.entityType}</td>
                                <td>{data.entityId}</td>
                                <td>{new Date(data.createdAt).toLocaleString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </>
    )
}