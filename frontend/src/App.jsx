
import './App.css'
import { RouterProvider } from 'react-router-dom'
import { router } from './routes'
import { Toaster } from 'react-hot-toast'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { AuthProvider } from './context/AuthProvider.jsx';
import { DarkModeProvider } from './context/DarkModeContext.jsx';
import { CartProvider } from './context/CartProvider.jsx';

function App() {
  

  return (
    <DarkModeProvider>
      <AuthProvider>
        <CartProvider>
          <Toaster  position="top-center"  />
          <RouterProvider router={router} />
          <ToastContainer
                  position="top-center"
                  autoClose={3000}
                  hideProgressBar={false}
                  newestOnTop
                  closeOnClick
                  rtl={false}
                  pauseOnFocusLoss
                  draggable
                  pauseOnHover
                  theme="colored"
                />
        </CartProvider>
      </AuthProvider>
    </DarkModeProvider>
  )
}

export default App
