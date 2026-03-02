import React from 'react'
import '../styles/feed.scss'
import Post from '../components/Post'
import { usePost } from '../hooks/usePost'
import { useEffect } from 'react'

const Feed = () => {
    let {feed,loading,handleGetFeed}=usePost()
    
    useEffect(()=>{
        handleGetFeed()
    },[])
    if(!feed){
        return <h1>loading</h1>
    }
  return (
    <main>
        <div className="postContainer">
            {
                feed.map(element => {
                    return <Post post={element} />
                    
                })
            }
        </div>
      
    </main>
  )
}

export default Feed
