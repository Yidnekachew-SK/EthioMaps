import { useState, useEffect } from 'react';
import { useNavigate , useOutletContext } from "react-router";
import { UsersRound, CircleCheck, LogIn } from 'lucide-react';

export function CreatedUsersCard() {
    const [count, setCount] = useState(0);
    const {setUser, token, setToken, api} = useOutletContext();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchUserCount = async () => {
            try {
                const response = await fetch(`${api}/admin/count/users`, {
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
                    throw new Error("Failed to fetch users count");
                }

                const data = await response.json();
                setCount(data.count);
            } catch (err) {
                console.error("Error fetching users count:", err);
            }
        }

        fetchUserCount();
    }, [token])

    return (
        <div className='card'>
            <div className="icon cardIcon1"><UsersRound /></div>
            <div className='cardInfo'>
                <p>Users created</p>
                <p className='count'>{count}</p>
                <p>All accounts created in this workspace</p>
            </div>
        </div>
    )
}

export function ActiveUsersCard() {
    const [count, setCount] = useState(0);
    const {setUser, token, setToken, api} = useOutletContext();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchActiveUserCount = async () => {
            try {
                const response = await fetch(`${api}/admin/count/active`, {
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
                    throw new Error("Failed to fetch active users count");
                }

                const data = await response.json();
                setCount(data.count);
            } catch (err) {
                console.error("Error fetching active users count:", err);
            }
        }

        fetchActiveUserCount();
    }, [token])

    return (
        <div className='card'>
            <div className="icon cardIcon2"><CircleCheck /></div>
            <div className='cardInfo'>
                <p>Active access</p>
                <p className='count'>{count}</p>
                <p>Active users in the last 30 days</p>
            </div>
        </div>
    )
}

export function LoggedUsersCard() {
    const [count, setCount] = useState(0);
    const {setUser, token, setToken, api} = useOutletContext();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchLoggedUserCount = async () => {
            try {
                const response = await fetch(`${api}/admin/count/login`, {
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
                    throw new Error("Failed to fetch logged users count");
                }

                const data = await response.json();
                setCount(data.count);
            } catch (err) {
                console.error("Error fetching logged users count:", err);
            }
        }

        fetchLoggedUserCount();
    }, [token])

    return (
        <div className='card'>
            <div className="icon cardIcon3"><LogIn /></div>
            <div className='cardInfo'>
                <p>Logged in users</p>
                <p className='count'>{count}</p>
                <p>Unique users who logged in today</p>
            </div>
        </div>
    )
}

