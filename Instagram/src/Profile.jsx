import React, { useState, useEffect } from 'react'
import axios from 'axios'

function Profile() {

    const [profile, setProfile] = useState(null);

    const [followers, setFollowers] = useState([]);

    const [unfollowed, setUnfollowed] = useState(0);

    useEffect(() => {
        axios.get('http://localhost:3000/profile')
        .then(data => {setProfile(data.data)})
        .catch(err => console.log(err))

        axios.get('http://localhost:3000/followers')
        .then(data => setFollowers(data.data))
        .catch(err => console.log(err))
    },[unfollowed])

    function HandleOnChange(e){
        setProfile(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    const handleUpdate = async () => {
        axios.put('http://localhost:3000/profile', profile)
        .then(alert("Profile updated successfully"))
        .catch(err => console.log(err))
    }

    const handleUnfollow = async(id, username) => {
        axios.delete(`http://localhost:3000/followers/${id}`)
        .then(() => {
            alert('You unfollowed ' + username);
            setUnfollowed(prev => !prev);
        })
        .catch(err => console.log(err))
    }

  /*return (
    <div className='m-5'>
        {profile ? (
            <div>
                <img src = {profile.profilePic} alt = "Profile Pic" className='profile rounded-circle'/>
                <h5>{profile.username}</h5>
                <input type = "text" value = {profile.username} name = "username" className='form-control my-4' onChange = {HandleOnChange}/>
                <input type = "text" value = {profile.profilePic} name = "profilePic" className='form-control' onChange = {HandleOnChange}/>
                <button className='btn btn-primary my-4' onClick = {handleUpdate}>Update</button>
            </div>
        ):(
            <div>Loading Profile...</div>
        )}

        {followers.length > 0 ? (
            followers.map(follower => (
                <div key = {follower.id} className = 'd-flex my-2'>
                    {follower.username}
                    <button className = 'btn btn-secondary ms-auto' onClick = {() => {handleUnfollow(follower.id, follower.username)}}>Unfollow</button>
                </div> 
            ))
        ) : (
            <div>Loading Followers...</div>
        )}
    </div>
  )*/
 return (
  <div className="d-flex justify-content-center mt-5">
    <div className="card p-4 shadow-sm" style={{ maxWidth: "500px", width: "100%" }}>
      {profile ? (
        <>
        <div className="text-center mb-4">
            <img src={profile.profilePic} alt="Profile Pic" className="profile rounded-circle mb-3"/>
            <h5>{profile.username}</h5>
        </div>
        <input type="text" value={profile.username} name="username" className="form-control my-3" onChange={HandleOnChange}/>
        <input type="text" value={profile.profilePic} name="profilePic" className="form-control" onChange={HandleOnChange}/>
        <button className="btn btn-primary w-100 my-3" onClick={handleUpdate}>
            Update Profile
        </button>
        </>
      ) : (
        <div>Loading Profile...</div>
      )}

      <hr />

      <h6 className="mb-3">Followers</h6>

      {followers.length > 0 ? (
        followers.map(follower => (
          <div key={follower.id} className="d-flex align-items-center my-2">
            {follower.username}
            <button 
              className="btn btn-sm btn-outline-danger ms-auto"
              onClick={() => handleUnfollow(follower.id, follower.username)}
            >
              Unfollow
            </button>
          </div>
        ))
      ) : (
        <div>Loading Followers...</div>
      )}

    </div>
  </div>
)
}

export default Profile