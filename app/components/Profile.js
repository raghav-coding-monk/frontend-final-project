import React, { useEffect, useContext, useState } from "react"
import Page from "./Page"
import { Link, useParams } from "react-router-dom"
import Axios from "axios"
import StateContext from "../StateContext"
import ProfilePosts from "./ProfilePosts"
function Profile() {
  const { username } = useParams()
  const appState = useContext(StateContext)
  const [profileData, setProfileData] = useState({
    profileUsername: "...",
    profileAvatar: "https://gravatar.com/avatar/placeholder?s=128",
    isFollowing: false,
    counts: { postCount: "", followerCount: "", followingCount: "" },
    posts: []
  })

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await Axios.post(`/profile/${username}`, { token: appState.user.token })
        setProfileData(response.data)
      } catch (e) {
        console.log("There was a problem fetching profile data.", e.response ? e.response.data : e.message)
      }
    }
    fetchData()
  }, [username, appState.user.token])

  return (
    <Page title="Profile Screen">
      <h2>
        <img className="avatar-small" src={profileData.profileAvatar} /> {profileData.profileUsername}
        <button className="btn btn-primary btn-sm ml-2">
          Follow <i className="fas fa-user-plus"></i>
        </button>
      </h2>

      <div className="profile-nav nav nav-tabs pt-2 mb-4">
        <span className="active nav-item nav-link">
          Posts: {profileData.counts.postCount}
        </span>
        <span className="nav-item nav-link">
          Followers: {profileData.counts.followerCount}
        </span>
        <span className="nav-item nav-link">
          Following: {profileData.counts.followingCount}
        </span>
      </div>

      <div className="list-group">
        {profileData.posts.length ? (
          profileData.posts.map(post => (
            <Link key={post._id} to={`/post/${post._id}`} className="list-group-item list-group-item-action">
              <img className="avatar-tiny" src={profileData.profileAvatar} /> <strong>{post.title}</strong>
              <span className="text-muted small"> on {new Date(post.date).toLocaleDateString()}</span>
            </Link>
          ))
        ) : (
          <div className="list-group-item list-group-item-action text-muted">No posts yet.</div>
        )}
      </div>
      <ProfilePosts />
    </Page>
  )
}

export default Profile
