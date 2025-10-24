import { useState } from 'react'
import './App.css'
import Signup from './components/signup.jsx'
import Login from './components/login.jsx'
import { getAuth } from 'firebase/auth';
import Dashboard from './components/dashboard.jsx'
import Forgot from './components/forgot.jsx';

function App() {
  const [isloggedin, setIsloggedin] = useState(false);
  const [issignup, setIssignup] = useState(false);
  const [ShowForgotPassword, setShowForgotPassword] = useState(false);
  const user = getAuth().currentUser;

  return (
    <div id='app'>
      <video autoPlay muted loop id="bg-video">
        <source src="/videos/bg1.mp4" type="video/mp4" />
      </video>
      <h1>Welcome to FarmBuddy</h1>
      <div id ='bigcon'>
      {!isloggedin ? (
        <>
          {!issignup ? (
            <>
            {!ShowForgotPassword ? (
              <>
              <Login onLogin={() => setIsloggedin(true)} />

              <button onClick={() => setShowForgotPassword(true)}> Forgot Password?</button>
              <p> Don't have an account {' '} <button onClick={() => setIssignup(true)}>Sign Up</button> </p>
              </>
            ):(
              <>
              {ShowForgotPassword && <Forgot onClose={() => setShowForgotPassword(false)} />}
              </>
            )}
            </>
          ) : (
            <>
            <Signup />
            <p> Already have an account? {' '} <button onClick={() => setIssignup(false)}>Sign In</button> </p>
            </>)}
        </>
      ): (
        <div>
           <Dashboard user={user} onLogout={() => setIsloggedin(false)} />
        </div>
      )}
      </div>

    </div>
  );
}


export default App;
