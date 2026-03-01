import React from 'react'
import router from './routes.jsx'
import { RouterProvider } from 'react-router-dom'
import AuthProvider from './features/auth/auth.context.jsx'


const App = () => {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
    
  )
}

export default App
