import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { RouterProvider } from 'react-router/dom'
import { router } from './Router/Routes.jsx'
// import BooksContext from './assets/Context/BooksContext.jsx'
import BooksProvider from './assets/Context/BooksContext.jsx'
import { ToastContainer } from 'react-toastify'




createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BooksProvider>
     <RouterProvider router={router} />
     <ToastContainer></ToastContainer>
    </BooksProvider>
  
   
  </StrictMode>,
)
