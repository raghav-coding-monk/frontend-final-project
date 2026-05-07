import React, { useRef, useState, useReducer, useEffect ,useContext} from "react"
import ReactDOM from "react-dom/client"
import { useImmerReducer } from "use-immer"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Axios from "axios"
Axios.defaults.baseURL = "http://localhost:5005"

import StateContext from "./StateContext"
import DispatchContext from "./DispatchContext"
import {CSSTransition} from "react-transition-group"
// My Components
import Header from "./components/Header"
import HomeGuest from "./components/HomeGuest"
import Home from "./components/Home"
import Footer from "./components/Footer"
import About from "./components/About"
import Terms from "./components/Terms"
import  Search  from "./components/Search"
import CreatePost from "./components/createPost"
import ViewSinglePost from "./components/ViewSinglePost"
import FlashMessages from "./components/FlashMessages"
import Profile from "./components/Profile"
//import ProfileDisplay from "./components/ProfileDisplay"
import ProfileUpload from "./components/ProfileUpload"
import "./main.css"
function Main() {
  const searchRef=useRef(null)

  // This is the "Hydration" part. 
  // It runs once when the app starts.
  const initialState = {
    loggedIn: Boolean(localStorage.getItem("complexappToken")),
    flashMessages: [],
    user: {
      token: localStorage.getItem("complexappToken"),
      username: localStorage.getItem("complexappUsername"),
      avatar: localStorage.getItem("complexappAvatar")
    },
    isSearchOpen: false
  }

  // ... your reducer and useEffect logic ...


  function ourReducer(draft, action) {
    switch (action.type) {
      case "login":
        draft.loggedIn = true
        draft.user = action.data
        return
      case "logout":
        draft.loggedIn = false
        // Clear user data in state too
        draft.user = { token: "", username: "", avatar: "" }
        return
      case "flashMessage":
      // action.value is "Welcome back!"
        draft.flashMessages.push(action.value) 
        return
      case "openSearch":
       draft.isSearchOpen =true
       return
      case "closeSearch":
        draft.isSearchOpen =false
        return
    }
  }

  const [state, dispatch] = useImmerReducer(ourReducer, initialState)

  // 2. Sync state to localStorage whenever state.loggedIn changes
  useEffect(() => {
    if (state.loggedIn) {
      localStorage.setItem("complexappToken", state.user.token)
      localStorage.setItem("complexappUsername", state.user.username)
      localStorage.setItem("complexappAvatar", state.user.avatar)
    } else {
      localStorage.removeItem("complexappToken")
      localStorage.removeItem("complexappUsername")
      localStorage.removeItem("complexappAvatar")
    }
  }, [state.loggedIn])

  return (
    <StateContext.Provider value={state}>
      <DispatchContext.Provider value={dispatch}>
        <BrowserRouter>
          <FlashMessages messages={state.flashMessages} />
          <Header />
          <Routes>

            <Route path="/profile-post/:username/*" element={<Profile />} />
            <Route path="/" element={state.loggedIn ? <Home /> : <HomeGuest />} />
            <Route path="/post/:id" element={<ViewSinglePost />} />
            <Route path="/create-post" element={<CreatePost />} />
            <Route path="/about-us" element={<About />} />
            <Route path="/terms" element={<Terms />} />
          <Route path="/profile-upload/:id" element={<ProfileUpload />} />
          </Routes>
          <CSSTransition nodeRef={searchRef} timeout={830} in={state.isSearchOpen} classNames="search-overlay" unmountOnExit>
           <div ref={searchRef} className="search-overlay">
            <Search />
            </div>
          </CSSTransition>
          <Footer />
        </BrowserRouter>
      </DispatchContext.Provider>
    </StateContext.Provider>
  )
}
const root = ReactDOM.createRoot(document.querySelector("#app"))
root.render(<Main />)

if (module.hot) {
  module.hot.accept()
}
