//import React, { useState } from "react"
import Page from "./Page"
import Axios from "axios"
import React, { useState, useContext } from "react" // Added useContext
import DispatchContext from "../DispatchContext"    // Import your context file

function HomeGuest() {
  const [username, setUsername] = useState()
  const [email, setEmail] = useState()
  const [password, setPassword] = useState()
const appDispatch = useContext(DispatchContext)
  // frontend/components/HomeGuest.js

// Look for this function in HomeGuest.js
async function handleSubmit(e) {
  e.preventDefault();
 try {
    // 1. Submit to backend
    const response = await Axios.post("/register", { username, email, password });
    
    if (response.data) {
      // 2. IMPORTANT: Update the Global State in Main.js
      // response.data should contain {token, username, avatar}
      appDispatch({ type: "login", data: response.data });
      
      // 3. Show a success message
      appDispatch({ type: "flashMessage", value: "Congrats! Your account is ready." });
      
      console.log("User created and state updated.");
    }
  } catch (e) {
  if (e.response && e.response.data) {
    let message = "Validation failed."
    
    // If backend sends an array: ["Error 1", "Error 2"]
    if (Array.isArray(e.response.data)) {
      message = e.response.data.join(", ")
    } 
    // If backend sends an object: {username: "Taken"}
    else if (typeof e.response.data === "object") {
      message = Object.values(e.response.data).join(", ")
    }
    // If backend sends a simple string: "Error"
    else {
      message = e.response.data
    }

    appDispatch({ type: "flashMessage", value: message })
  } else {
    console.log("There was an unexpected error.")
  }
}}
  return (
    <Page title="Welcome!" wide={true}>
      <div className="row align-items-center">
        <div className="col-lg-7 py-3 py-md-5">
          <h1 className="display-3">Remember Writing??$?</h1>
          <p className="lead text-muted">Are you sick of short tweets and impersonal &ldquo;shared&rdquo; posts that are reminiscent of the late 90&rsquo;s email forwards? We believe getting back to actually writing is the key to enjoying the internet again.</p>
        </div>
        <div className="col-lg-5 pl-lg-5 pb-3 py-lg-5">
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="username-register" className="text-muted mb-1">
                <small>Username</small>
              </label>
              <input onChange={e => setUsername(e.target.value)} id="username-register" name="username" className="form-control" type="text" placeholder="Pick a username" autoComplete="off" />
            </div>
            <div className="form-group">
              <label htmlFor="email-register" className="text-muted mb-1">
                <small>Email</small>
              </label>
              <input onChange={e => setEmail(e.target.value)} id="email-register" name="email" className="form-control" type="text" placeholder="you@example.com" autoComplete="off" />
            </div>
            <div className="form-group">
              <label htmlFor="password-register" className="text-muted mb-1">
                <small>Password</small>
              </label>
              <input onChange={e => setPassword(e.target.value)} id="password-register" name="password" className="form-control" type="password" placeholder="Create a password" />
            </div>
            <button type="submit" className="py-3 mt-4 btn btn-lg btn-success btn-block">
              Sign up for ComplexApp
            </button>
          </form>
        </div>
      </div>
    </Page>
  )
}

export default HomeGuest
