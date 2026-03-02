import React from 'react'
import { useState } from 'react'
import { createContext } from 'react'

export const postContext=createContext()

const PostProvider = ({children}) => {
    let [feed,setFeed]=useState(null)
    let [loading,setLoading]=useState(false)

  return (
    <postContext.Provider value={{feed,setFeed,loading,setLoading}} >
        {children}
      
    </postContext.Provider>
  )
}

export default PostProvider
