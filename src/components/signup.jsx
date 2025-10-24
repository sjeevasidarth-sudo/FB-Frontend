import { useState } from 'react';
import { registerUser, sendverificationEmail } from '../firebaseauth.js';
import './style.css'

function Sighnup() {
    const[email,setEmail]=useState("");
    const[password,setPassword]=useState("");
    const [message,setMessage]=useState("");
    const [error,setError]=useState("");

    const handleSubmit=async(e)=>{
        e.preventDefault();
        try{
            await registerUser(email,password);
            await sendverificationEmail();
            await setMessage("Registration successful! Please check your email for verification.");
        }catch(err){
            setError(err.message);
        }
    };

    return(
        <div id='signbody'>
            <div className='signupcon' id ='signupcontainer'>
                <h2>Sign Up</h2>
                <input type="email" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} required />
                <input type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} required />
                <button id = 'signupbutton' onClick={handleSubmit}>Sign Up</button>
                {message && <p id="success-message">{message}</p>}
                {error && <p id="error-message">{error}</p>}
            </div>
        </div>
    )
    
};

export default Sighnup;