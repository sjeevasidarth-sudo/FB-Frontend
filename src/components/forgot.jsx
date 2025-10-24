import React, { useState } from 'react';
import { sendresetpasswordemail } from '../firebaseauth.js';

function Forgot({onClose}) {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState(''); 

    const handleresetPassword = async (e) => {
        e.preventDefault(); 

        try {
            await sendresetpasswordemail(email);
            setMessage('Password reset email sent! Please check your inbox.');
        } catch (err) {
            setError(err.message);
        }   
    };

  return (
    <div id = 'forgetbody' >
      <div className = "forgotcon" id ='forgetcontainer'>   
        <h2>Reset Password</h2>
        <input type="email" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} required />
        <button id = 'resetpasswordbutton' onClick={handleresetPassword}>Send Reset Email</button>
        <button id = 'resetclose' onClick={onClose} >Close </button>
        {message && <p id="success-message">{message}</p>}
        {error && <p id="error-message">{error}</p>}    
      </div>
    </div>
  )
};

export default Forgot;