import React from "react" ;
import "./App.css";

function App(){
  return( 
    <div className="container">
      <div className="left"> 
        <h1>Start Your <br/>Journey <br/> with us</h1>
      </div>

      <div className="right">
        <div className="card">
          <h2>Welcome Back</h2>
          <p>Sign in to your account</p>
          <form>
            <label>Email</label>
            <input type="email" name="" id="" className="input" placeholder="aleenalloush11@gmail.com" />

               <label>Password</label>
            <input type="password" name="" id="" className="input" placeholder="Enter your password" />

            <div className="remember">
            <input type="checkbox" name="" id="remember" />
            <label htmlFor="remember"> Remember me </label>
            <a href="#" className="link"> Forgot Password</a>
            </div>

            <button type="submit" className="submit">Sign in</button>
            <div className="or"> or</div>
            <button type="button" className="google-btn">Sign in with Google</button>
            <p className="signup"><a href="#">Don't have an account?</a></p>
          </form>
        </div>
      </div>
    </div>
  );
}
export default App