import { useState } from "react";
import { useNavigate , useOutletContext } from "react-router";

function CreateUserForm({setDisplay}) {
    const [name, setName] = useState("");
    const [role, setRole] = useState("user");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState({});
    const [isCreating, setIsCreating] = useState(false);
    const [message, setMessage] = useState("");

    const {setUser, token, setToken, api} = useOutletContext();
    const navigate = useNavigate();


    const HandleCreateUser = async function (e) {
        e.preventDefault();
        setIsCreating(true);

        try {
            const response = await fetch(`${api}/admin/user`, {
                method: "POST",
                headers: { 
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify({
                    fullname: name,
                    role: role,
                    username: username,
                    password: password
                }),
            });

            if (response.status === 401) {
                localStorage.removeItem("token");
                setToken(null);
                setUser(null);
                navigate("/login", { replace: true });
                return;
            }

            const data = await response.json();

            if (!response.ok) {
                setErrors(data.errors);
                return
            }
            setMessage(data.message);
        } catch (err) {
            console.error(err);
            setMessage(data.message);
        } finally {
            setIsCreating(false);
            e.target.reset();
            setDisplay("users");
        }
    }

    return (
        <>
            <form className="createUserForm" onSubmit={HandleCreateUser}>
                <h2>Account details</h2>
                <div className="inputGroup">
                    <label htmlFor="fullname">Name</label>
                    <input
                        type="text"
                        name="fullname" 
                        id="fullname"
                        placeholder="Enter full name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                    {errors.name?.msg && <p className="error">{errors.name.msg}</p>}
                </div>

                <div className="inputGroup">
                    <label htmlFor="userRole">Role</label>
                    <select name="role" id="userRole" value={role} 
                        onChange={(e) => setRole(e.target.value)}>
                        <option value="SuperAdmin">SuperAdmin</option>
                        <option value="GISAdmin">GIS Admin</option>
                        <option value="user">User</option>
                    </select>
                    {errors.role?.msg && <p className="error">{errors.role.msg}</p>}
                </div>

                <div className="inputGroup">
                    <label htmlFor="username">Username</label>
                    <input
                        type="text"
                        name="username" 
                        id="username"
                        placeholder="Enter username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                    {errors.username?.msg && <p className="error">{errors.username.msg}</p>}
                </div>

                <div className="inputGroup">
                    <label htmlFor="password">Password</label>
                    <input
                        type="password"
                        name="password" 
                        id="password"
                        placeholder="Enter password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    {errors.password?.msg && <p className="error">{errors.username.msg}</p>}
                </div>

                <button type="submit" disabled={isCreating}>
                    {isCreating ? 'Creating user...' : 'Create user'}
                </button>

                {message && (
                    <p className="formSubmitMessage">{message}</p>
                )}
            </form>
        </>
    )
}

export default CreateUserForm