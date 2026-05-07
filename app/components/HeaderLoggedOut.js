import React, { useState, useContext } from "react"
import Axios from "axios"
import DispatchContext from "../DispatchContext"

function HeaderLoggedOut(props) {
  // 1. Pull in the dispatch function to update global state
  const appDispatch = useContext(DispatchContext)

  // 2. Local state for the form inputs only
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")

  async function handleSubmit(e) {
    e.preventDefault()

    if (!username.trim() || !password) {
      appDispatch({ type: "flashMessage", value: "Please enter username and password." })
      return
    }

    try {
      // 3. Make the request to your backend
      const response = await Axios.post("/login", {
        username: username.trim().toLowerCase(),
        password
      })
      
      if (response.data) {
        // 4. Update Global State in Main.js
        // This triggers the 'login' case in your reducer
        appDispatch({ type: "login", data: response.data })
        
        appDispatch({ type: "flashMessage", value: "Welcome back!" })
      }
    }  catch (e) {
  // This will print the actual error from the server
  if (e.response) {
    console.log("Server responded with:", e.response.status, e.response.data)
  } else {
    console.log("Network error or server is down")
  }
  appDispatch({ type: "flashMessage", value: "Invalid username / password." })
}
  }


  return (
    <form onSubmit={handleSubmit} className="mb-0 pt-2 pt-md-0">
      <div className="row align-items-center">
        <div className="col-md mr-0 pr-md-0 mb-3 mb-md-0">
          <input
            onChange={e => setUsername(e.target.value)}
            name="username"
            className="form-control form-control-sm input-dark"
            type="text"
            placeholder="Username"
            autoComplete="off"
          />
        </div>
        <div className="col-md mr-0 pr-md-0 mb-3 mb-md-0">
          <input
            onChange={e => setPassword(e.target.value)}
            name="password"
            className="form-control form-control-sm input-dark"
            type="password"
            placeholder="Password"
          />
        </div>
        <div className="col-md-auto">
          <button className="btn btn-success btn-sm">Sign In</button>
        </div>
      </div>
    </form>
  )
}

export default HeaderLoggedOut