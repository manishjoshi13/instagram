import React from 'react'
import router from './routes.jsx'
import { RouterProvider } from 'react-router-dom'
import AuthProvider from './features/auth/auth.context.jsx'
import PostProvider from './features/posts/post.context.jsx'


const App = () => {
  return (
    <AuthProvider>
      <PostProvider>
        <RouterProvider router={router} />
      </PostProvider>
    </AuthProvider>
    
  )
}

export default App
