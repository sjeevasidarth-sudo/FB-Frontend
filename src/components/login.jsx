import { useState } from "react";
import { loginUser } from "../firebaseauth";
import { isemailverified } from "../firebaseauth";
import Forgot from "./forgot.jsx";

function Login({onLogin}) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');   
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [ShowForgotPassword, setShowForgotPassword] = useState(false);
    const handleLogin = async (e) => {
        e.preventDefault();
            try {   
                await loginUser(username, password); 
                if(!isemailverified()) {
                    setError("Please verify your email before logging in.");
                }
                setMessage("Login successful!"); 
                setError("");
                onLogin();
            } catch (err) {
                setError(err.message);
                setMessage("");
            }   
    };  
    return (
        <div id = 'loginbody'>
            <div className = "logcon" id ='logincontainer'>
                <h2>Login</h2>
                <input type="email" placeholder="Email" value={username} onChange={(e)=>setUsername(e.target.value)} required />
                <input type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} required />
                <button id = 'loginbutton' onClick={handleLogin}>Login</button>
                {message && <p id="success-message">{message}</p>}
                {error && <p id="error-message">{error}</p>}
            </div>
        </div>  
    )
};

export default Login;