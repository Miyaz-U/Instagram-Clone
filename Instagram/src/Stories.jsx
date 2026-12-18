import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom';

function Stories() {

  const [stories, setStories] = useState([]);

  const navigate = useNavigate();

  let tot = 0;

  useEffect(() => {

    fetch('http://localhost:3000/story')
    .then(data => data.json())
    .then(data => setStories(data))
    .catch(err => console.log(err))
  },[]);

  return (
    /*<div className="d-flex justify-content-center py-3 story-container">*/
    <div className="story-container">
      <div className='d-none'>
        {tot = stories.length}
      </div>
      {stories.length > 0 ? (
        // stories.map(story => (
        //   <div key={story.id} className='text-center mx-1 story-item' onClick = {() => {navigate(`/story/${story.id}/${tot}`)}}>
        //     {/*<div className='gradient-border'>
        //       <img src = {story.profilePic} alt = 'dp' className='story-dp rounded-circle' />
        //     </div>
        //     <p className='text-truncate' style = {{width:"50px"}}>{story.username}</p>*/}
        //     <div className="text-center mx-2" style={{ cursor: "pointer" }}>
        //       <div className="story-ring">
        //         <img src={story.profilePic} alt={story.username} className="story-image rounded-circle"/>
        //       </div>
        //       <small className="d-block mt-1 story-username text-truncate"> 
        //         {story.username}
        //       </small>
        //     </div>
        //   </div>
        // ))
        stories.map(story => (
            <div key={story.id} className="story-item" onClick={() => navigate(`/story/${story.id}/${tot}`)}>
              <div className="story-ring">
                <img src={story.profilePic} alt={story.username} className="story-image"/>
              </div>
              <span className="story-username">
                {story.username}
              </span>
            </div>
          ))
      ):(
        <p>Loading....</p>
      )}
    </div>
  )
}

export default Stories