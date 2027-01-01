import { useState, useEffect } from "react";
import { useNavigate , useOutletContext } from "react-router";
import { Ban } from 'lucide-react';
import RevokeCard from "./revokeCard";

export function CreatedUsersTable({ isOverview = false }) {
    const [usersData, setUsersData] = useState([]);
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(true);
    const [refresh, setRefresh] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null)

    const {setUser, token, setToken, isLoggedIn, api} = useOutletContext();
    const navigate = useNavigate();

    useEffect(() => {
        if (!token) return;

        const fetchCreatedUsers = async () => {
            try {
                const url = isOverview ? `${api}/admin/overview/users` : `${api}/admin/user` ;

                const response = await fetch(url, {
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

    const handleRevokeSuccess = () => {
        setSelectedUser(null);
        setRefresh((prev) => !prev);
    }

    if (loading) { return <p>Loading User logs...</p>; }
    if (error) { return <p style={{ color: "red" }}>{error}</p>; }

    return (
        <>
            {selectedUser ? 
                ( selectedUser && (
                    <RevokeCard user={selectedUser} onSuccess={handleRevokeSuccess}
                        onClose={() => setSelectedUser(null)}
                    />
                )) : usersData.length === 0 ? (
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
                            {usersData?.map((data) => (
                                <tr key={data.id}>
                                    <td>{data.name}</td>
                                    <td>{data.username}</td>
                                    <td>{data.role}</td>
                                    <td>{new Date(data.createdAt).toLocaleString()}</td>
                                    <td className={data.role != "revoked" ? "activeGreen" : "revokeRed"}>
                                        {data.role != "revoked" ? "Active" : "Revoked"}
                                    </td>
                                    <td className="actionCell">
                                        {data.role != "revoked" ?
                                            <button type="button" key={data.id} onClick={() => setSelectedUser({name: data.name, id: data.id})} >
                                                <Ban className="banIcon" /> Revoke access
                                            </button>
                                            : "-"
                                        }
                                    </td>
                                </tr>
                            ))}
                        </tbody>

                    </table>
                )
            }
        </>
    )
}

export function ActivityLogTable({ isOverview = false }) {
    const [logData, setlogData] = useState([]);
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(true);

    const {setUser, token, setToken, isLoggedIn, api} = useOutletContext();
    const navigate = useNavigate();

    useEffect(() => {
        if (!token) return;

        const fetchActivityLogs = async () => {
            try {
                const url = isOverview ? `${api}/admin/overview/logs` : `${api}/admin/logs` ;

                const response = await fetch(url, {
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
    }, [token, isLoggedIn]);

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
                            <th>Target user</th>
                            <th>Table</th>
                            <th>Table row</th>
                            <th>Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {logData?.map((data) => (
                            <tr key={data.id}>
                                <td>{data.action}</td>
                                <td>{data.actor != null ? data.actor.name : "-"}</td>
                                <td>{data.targetUser != null ? data.targetUser?.name : "-"}</td>
                                <td>{data.entityType != null ? data.entityType : "-"}</td>
                                <td>{data.entityId != null ? data.entityId : "-"}</td>
                                <td>{new Date(data.createdAt).toLocaleString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </>
    )
}