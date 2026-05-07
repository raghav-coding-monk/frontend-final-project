import React, { useState , useEffect, useContext} from "react"
import Axios from "axios"
import { useNavigate } from "react-router-dom" // 1. Import the hook
//import ExampleContext from "../ExampleContext"
import DispatchContext from "../DispatchContext"
import StateContext from "../StateContext"


function CreatePost(props) {
  const [title, setTitle] = useState()
  //const {addFlashMessage} = useContext(ExampleContext)
  const appDispatch =useContext(DispatchContext)
  const appState = useContext(StateContext)

  const [body, setBody] = useState()
  const navigate = useNavigate() // 2. Initialize the navigate function

  async function handleSubmit(e) {
  e.preventDefault()
  try {
    // 1. Use relative path since baseURL is set in Main.js
    // 2. Fixed 'apState' to 'appState'
    const response = await Axios.post("/create-post", {
      title,
      body,
      username: appState.user.username,
      token: appState.user.token 
    })
    
    appDispatch({ type: "flashMessage", value: "Congrats, you created a new post!" })
    
    // 3. Navigate using the ID returned from your backend
    navigate(`/post/${response.data}`)
    console.log("New post was created")
  } catch (e) {
    // It's helpful to log the actual error to see what went wrong
    console.log("Post request failed:", e.response ? e.response.data : e.message)
  }
}
  // ... your return (form) code ...
     
  return (
    <div>
      <form onSubmit={handleSubmit} className="create-post-form">
        <div className="form-group">
          <label htmlFor="post-title" className="text-muted mb-1">
            <small>Title</small>
          </label>
          <input onChange={e => setTitle(e.target.value)} autoFocus name="title" id="post-title" className="form-control form-control-lg form-control-title" type="text" placeholder="" autoComplete="off" />
        </div>

        <div className="form-group">
          <label htmlFor="post-body" className="text-muted mb-1 d-block">
            <small>Body Content</small>
          </label>
          <textarea onChange={e=>setBody(e.target.value)} name="body" id="post-body" className="body-content tall-textarea form-control" type="text"></textarea>
        </div>

        <button className="btn btn-primary">Save New Post</button>
      </form>
    </div>
  )

}
export default CreatePost