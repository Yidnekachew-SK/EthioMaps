import { useState } from "react";

function CreateUserForm() {
    const [name, setName] = useState("");
    const [role, setRole] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState(["", "", "", ""])

    return (
        <>
            <form>
                <div className="inputGroup">
                    <label htmlFor="fullname">Name</label>
                    <input
                        type="text"
                        name="name" 
                        id="fullname"
                        placeholder="Enter full name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                    {errors[0] && <p className="error">{errors[0]}</p>}
                </div>

                <div className="inputGroup">
                    <label htmlFor="userRole">Role</label>
                    <select name="role" id="userRole">
                        <option value="superAdmin">SuperAdmin</option>
                        <option value="gisAdmin">GIS Admin</option>
                        <option value="user">User</option>
                    </select>
                    {errors[1] && <p className="error">{errors[1]}</p>}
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
                    {errors[2] && <p className="error">{errors[2]}</p>}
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
                    {errors[3] && <p className="error">{errors[3]}</p>}
                </div>

                <button type="submit">Create user</button>
            </form>
        </>
    )
}

export default CreateUserForm