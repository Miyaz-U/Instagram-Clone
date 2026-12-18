import React, { useState, useEffect, useRef } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'

function ViewStory() {

    const {id, tot} = useParams();

    const [story, setStory] = useState(null);

    const navigate = useNavigate();

    const [progress, setProgress] = useState(0);
    
    const timerRef = useRef(null);

    const [paused, setPaused] = useState(false);

    const holdRef = useRef(false);

    const [fade, setFade] = useState(true);

    useEffect(() => {
      setFade(false);   // start fade out
      const timer = setTimeout(() => {
        setFade(true);  // fade in new story
      }, 150);
      return () => clearTimeout(timer);
    }, [id]);

    // useEffect(() => {
    //   setProgress(0);
    //   timerRef.current = setInterval(() => {
    //     setProgress(prev => {
    //       if (prev >= 100) {
    //         clearInterval(timerRef.current);
    //         navigate(`/story/${Number(id)+1}/${tot}`);
    //         return 100;
    //       }
    //       return prev + 2;
    //     });
    //   }, 60);
    //   return () => clearInterval(timerRef.current);
    // }, [id]);

    useEffect(() => {
      clearInterval(timerRef.current);   // stop previous timer
      setProgress(0);                    // reset progress
      if (paused) return;
      timerRef.current = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(timerRef.current);
            navigate(`/story/${Number(id)+1}/${tot}`);
            return 100;
          }
          return prev + 2;
        });
      }, 60);
      return () => clearInterval(timerRef.current);
    }, [paused, id]);

    // const handleStoryClick = (e) => {
    //   const screenWidth = window.innerWidth;
    //   const clickX = e.clientX;
    //   if (clickX < screenWidth / 2) {
    //     if (Number(id) > 1) {
    //       navigate(`/story/${Number(id) - 1}/${tot}`);
    //     }
    //   } else {
    //     if (Number(id) < Number(tot)) {
    //       navigate(`/story/${Number(id) + 1}/${tot}`);
    //     }
    //   }
    // };

    useEffect(() => {
        fetch(`http://localhost:3000/story/${id}`)
        .then(res => {
          if (!res.ok) {
            throw new Error("Story not found");
          }
          return res.json();
        })
        .then(data => setStory(data))
        .catch(err => console.log(err))
    }, [id]);

    useEffect(() => {
      if (Number(id) > Number(tot) || Number(id) <= 0) {
        navigate('/');
      }
    }, [id, tot, navigate]);

    useEffect(() => {
      setProgress(0);
    }, [id]);

    // useEffect(() => {
    //   if (Number(id) > Number(tot) || Number(id) <= 0) {
    //     navigate('/');
    //   }
    // }, [id, tot]);

  return (
    <div>
      {story? /*<div className="story-viewer" onClick={handleStoryClick}>*/
              /*<div className="story-viewer" onClick={handleStoryClick}
                                            onMouseDown={() => setPaused(true)}
                                            onMouseUp={() => setPaused(false)}
                                            onMouseLeave={() => setPaused(false)}
              >*/
              // <div className="story-viewer" onMouseDown={() => {
              //                                 holdRef.current = true;
              //                                 setPaused(true);
              //                               }}
              //                               onMouseUp={() => {
              //                                 setPaused(false);
              //                                 setTimeout(() => {
              //                                   holdRef.current = false;
              //                                 }, 100);
              //                               }}
              //                               onMouseLeave={() => {
              //                                 setPaused(false);
              //                                 holdRef.current = false;
              //                               }}
              //                               onClick={(e) => {
              //                                 if (!holdRef.current) {
              //                                   handleStoryClick(e);
              //                                 }
              //                               }}
              // >
              <div className="story-viewer" onMouseDown={() => setPaused(true)} onMouseUp={() => setPaused(false)} onMouseLeave={() => setPaused(false)}>
        <Link to={`/story/${Number(id)-1}/${tot}`} onClick={(e)=>e.stopPropagation()}><i className="bi bi-arrow-left"></i></Link>
        <div className="story-progress-container">
          {Array.from({ length: Number(tot) }).map((_, index) => (
            <div key={index} className="story-progress-bar">
              <div className="story-progress-fill"
                    style={{
                      width: index + 1 < Number(id) ? "100%" : index + 1 === Number(id) ? `${progress}%` : "0%"
                    }}>
              </div>
            </div>
          ))}
        </div>
        <img className={`vh-100 story-image-transition ${fade ? "fade-in" : "fade-out"}`} src={story.image} alt="story" />
        <Link to={`/story/${Number(id)+1}/${tot}`} onClick={(e)=>e.stopPropagation()}><i className="bi bi-arrow-right"></i></Link>
      </div> : 
      <div>
        Loading
      </div>
      }
    </div>
  )
}

export default ViewStory