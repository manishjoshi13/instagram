import React from 'react'
import '../styles/post.scss'

const Post = ({post}) => {
  return (
    <div className='post'>

        
        <img src={post.imageUrl} className='postImg' alt="" />
        <div className="userInfo">
            <div className="userTop">

            <img src={post.user.profile_pic} alt="" className="userImg" />

            <p className={post.user.username}>manishjoshi</p>

            </div>
            <p className={post.user.caption}> Amazing post</p>
        </div>
      
    </div>
  )
}

export default Post
