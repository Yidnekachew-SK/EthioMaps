import { useState } from "react";
import { useNavigate, useOutletContext } from "react-router";
import '../styles/authStyles.css';
import Nav from '../components/nav';

function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState(["", ""]);
    const [isLogging, setIsLogging] = useState(false);
    const [message, setMessage] = useState(false);
    const navigate = useNavigate();

    const {setToken, api} = useOutletContext();

    const handleLogin = async function(e) {
        e.preventDefault();
        setIsLogging(true);

        try {
            const response = await fetch(`${api}/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, password }),
            });

            const data = await response.json();

            if (!response.ok) {
                setErrors(data.error);
                return
            }

            localStorage.setItem("token", data.token);
            setToken(data.token);

            if (data.user.role === "SuperAdmin") {
                navigate("/admin");
            } else if (data.user.role === "GISAdmin") {
                navigate("/dashboard");
            } else {
                setMessage(true);
                return
            }
        } catch (err) {
            console.error(err);
        } finally {
            setIsLogging(false);
        }
    }
    return(
        <>
            <Nav />
            <div className="formSection">
                <form className="loginForm" onSubmit={handleLogin}>
                    <h2>Welcome back</h2>
                    <p className="formDescription">Enter your details to log in.</p>
                    <div>
                        <label htmlFor="username">Username: </label>
                        <input type="text" name="username" id="username" placeholder="Enter your username"
                            value={username} onChange={(e) => setUsername(e.target.value)} required/>
                        {errors[0] && <p className="error">{errors[0]}</p>}
                    </div>
                    <div>
                        <label htmlFor="password">Password: </label>
                        <input type="password" name="password" id="password" placeholder="Enter your password"
                            value={password} onChange={(e) => setPassword(e.target.value)} required/>
                        {errors[1] && <p className="error">{errors[1]}</p>}
                    </div>
                    <button type="submit" disabled={isLogging}>
                        {isLogging ? 'Logging in...' : 'Login'}
                    </button>
                    {message && 
                        <p style={{color: 'red', textAlign: 'center'}}>Your access is revoked!</p>
                    }
                </form>
            </div>
        </>
    )
}

export default Login