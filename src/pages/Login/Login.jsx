import React, { useState } from 'react'
import axios from "axios";
import './Login.css'
import logo from '../../assets/logo.png'
import { useNavigate } from "react-router-dom";

const Login = () => {

  const [signState, setSignState] = useState("Sign In");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

//   const handleSignup = async (e) => {
//     e.preventDefault();
//     if (signState === "Sign In") {
//         alert("Login functionality will be added next.");
//         return;
//     }
//     try { const response = await axios.post("http://localhost:8001/Login",
//             {   name,
//                 email,
//                 password,
//             });
//         alert(response.data.message);
//     } catch (error) {
//         console.log(error);
//         alert("Signup Failed");
//     }
// };
const handleSignup = async (e) => {
    e.preventDefault();
    try {
        if (signState === "Sign Up") {  // For Sign Up
            const response = await axios.post(
                "http://localhost:8001/Login",
                {   name,
                    email,
                    password,
                });
            alert(response.data.message);
            setSignState("Sign In");
        } else {                         // For Sign In
            const response = await axios.post(
                "http://localhost:8001/Login/login",
                {   email,
                    password,
                });
            alert(response.data.message);
            navigate("/home");
        }
    } catch (error) {
        if (error.response) {
            alert(error.response.data.message);
        } else {
            alert("Server Error");
        }}};

  return (
    <div className='login'>
      <img src={logo} className='login-logo' alt="" />
      <div className="login-form">
        <h1>{signState}</h1>
        <form onSubmit={handleSignup}>
          {signState==="Sign Up"?<input type="text" placeholder='Enter Your Name' 
           value={name} onChange={(e) => setName(e.target.value)}/>:<></>} 
          <input type="email" placeholder='Enter Your Email' 
            value={email} onChange={(e) => setEmail(e.target.value)}/>
          <input type="password" placeholder='Enter Your Password' 
          value={password} onChange={(e) => setPassword(e.target.value)}/>
          <button type="submit">{signState}</button>
          <div className="form-help">
            <div className="remember">
              <input type="checkbox" />
              <label htmlFor="">Remember Me</label>
            </div>
            <p>Need Help?</p>
          </div>
        </form>
        <div className="form-switch">
          {signState==="Sign In"?<p>New to Netflix? <span onClick={()=>setSignState("Sign Up")} >Sign Up Now</span></p>
          :<p>Already have Account? <span onClick={()=>setSignState("Sign In") }>Sign In Now</span></p>}
          
        </div>
      </div>
    </div>
  )
}

export default Login