import React, { useState, useEffect } from 'react'

function Posts() {


    const [posts, setPosts] = useState([]);
    useEffect(() => {
        fetch('http://localhost:3000/posts').
        then((data) => data.json()).
        then((data => setPosts(data))).
        catch(err => console.log(err))
    }, []);

    const [animatingPost, setAnimatingPost] = useState(null);


    const handleLike = (postId) => {
        setPosts(prevPosts =>
            prevPosts.map(post =>
                post.id === postId
                ? {
                    ...post,
                    isLiked: !post.isLiked,
                    likes: post.isLiked ? post.likes - 1 : post.likes + 1
                }
                : post
            )
        );
        setAnimatingPost(postId);
        setTimeout(() => {
            setAnimatingPost(null);
        }, 600);
    };

  return (
    <div className='d-flex justify-content-center'>
        {posts.length > 0 ? (
            <div>
                {posts.map((post) => (
                    <div className='my-3' key={post.id}>
                        {/*<div className='d-flex'>
                            <img className='dp rounded-circle' src = {post.profilePic} alt = "Profile Pic" />
                            <h5>{post.username}</h5>
                        </div>
                        <img className='image' src = {post.image} alt = "Post"/>
                        <div>
                            <i className="bi bi-heart"></i>
                            <i className="bi bi-chat"></i>
                            <i className="bi bi-send"></i>
                        </div>
                        <div>
                            <b>{post.likes} Likes</b>
                        </div>
                        <p>{post.caption}</p>*/}
                        <div className="card my-5 shadow-sm">
                            <div className="card-header border-0 d-flex align-items-center">
                                <img className="rounded-circle me-2" src={post.profilePic} alt="Profile Pic" width="35" height="35"/>
                                <div>
                                    <strong>{post.username}</strong>
                                    <div className="small">{post.location}</div>
                                </div>
                            </div>
                            {/*<img className="card-img-top" src={post.image} alt="Post" />*/}
                            <div className="post-image-container" onDoubleClick={() => handleLike(post.id)}>
                                <img className="card-img-top" src={post.image} alt="Post" />
                                {animatingPost === post.id && (
                                    <i className="bi bi-heart-fill heart-animation"></i>
                                )}
                            </div>
                            <div className="card-body">
                                <div className="mb-2 fs-5">
                                    {/*<i className="bi bi-heart me-3"></i>*/}
                                    <i className={`bi ${post.isLiked ? "bi-heart-fill text-danger heart-bounce" : "bi-heart"} me-3`}
                                        style={{ cursor: "pointer" }} 
                                        onClick={() => handleLike(post.id)}></i>
                                    <i className="bi bi-chat me-3"></i>
                                    <i className="bi bi-send"></i>
                                </div>
                                <div className="fw-bold">{post.likes} likes</div>
                                <p className="mb-1">
                                    <strong>{post.username}</strong> {post.caption}
                                </p>
                                <div className="small">
                                    {new Date(post.timestamp).toLocaleDateString()}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        ):(
            <div>
                Loading...
            </div>
        )}
    </div>
  )
}

export default Posts