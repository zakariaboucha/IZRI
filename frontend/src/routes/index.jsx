import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Public/home.jsx";
import Login from "../pages/guest/login.jsx";
import Register from "../pages/guest/register.jsx";
import Dashboard from "../pages/User/dashboard.jsx";
import PublicLayout from "../layouts/PublicLayout.jsx";
import GuestLayout from "../layouts/GuestLayout.jsx";
import UserLayout from "../layouts/UserLayout.jsx";
import ProtectedRoute from "../components/routes/ProtectedRoutes.jsx";
import GuestRoute from "../components/routes/GuestRoute.jsx";
import UserProfile from "../pages/User/Profile.jsx";
import UserSettigns from "../pages/User/Settings.jsx";
import AdminDashboard from "../pages/admin/Dashboard.jsx";
import AdminUsers from "../pages/admin/AdminUsers.jsx";
import AdminSettings from "../pages/admin/AdminSettings.jsx";
import AdminLayout from "../layouts/AdminLayout.jsx";
import ForgotPassword from "../pages/guest/ForgotPassword.jsx";
import ResetPassword from "../pages/guest/ResetPassword.jsx";
import OAuthSuccess from "../pages/guest/OAUthSuccess.jsx";
import OrderDetails from "../pages/OrderDetails.jsx";
import AdminProducts from "../pages/admin/AdminProducts.jsx";
import AdminOrders from "../pages/admin/AdminOrders.jsx";
import Notifications from "../components/admin/notifications.jsx";
import AdminAppointments from "../pages/admin/AdminAppointments.jsx";
import AdminTests from "../pages/admin/AdminTests.jsx";
import AdminCategories from "../pages/admin/AdminCategories.jsx";
import StockList from "../pages/admin/StockList.jsx";
import LowStock from "../pages/admin/LowStock.jsx";
import StockMovements from "../pages/admin/StockMovements.jsx";
import Products from "../pages/Products.jsx";
import ProductDetails from "../pages/ProductDetails.jsx";
import Cart from "../pages/Cart.jsx";
import Wishlist from "../pages/Wishlist.jsx";
import Orders from "../pages/Orders.jsx";
import Checkout from "../pages/Checkout.jsx";


export const router = createBrowserRouter([
    {
        element :<PublicLayout />,
        children:[
            {
        path: "/",
        element: <Home />
    },
    {
        path: "/products",
        element: <Products />
    },
    {
        path: "/product/:id",
        element: <ProductDetails />
    },
    {
        path: "/cart",
        element : <Cart />
    },
    {
        path: "/wishlist",
        element : <Wishlist />
    },
    {
        path: "/orders",
        element : <Orders />
    },
    {
        path: "/checkout",
        element : <Checkout />
    },
    {
        path: "/eye-tests",
        element: <div className="p-8"><h1 className="text-3xl font-bold">Eye Tests</h1><p className="mt-4">Eye tests page coming soon...</p></div>
    },
    {
        path: "/appointments",
        element: <div className="p-8"><h1 className="text-3xl font-bold">Appointments</h1><p className="mt-4">Appointments page coming soon...</p></div>
    },
    {
        path: "/about",
        element: <div className="p-8"><h1 className="text-3xl font-bold">About Us</h1><p className="mt-4">About page coming soon...</p></div>
    },
    {
        path: "/contact",
        element: <div className="p-8"><h1 className="text-3xl font-bold">Contact</h1><p className="mt-4">Contact page coming soon...</p></div>
    },
    {
        path: "/notifications",
        element: <Notifications />
    },
    
    {
        path: "*",
        element : <h1>Page not found</h1>
    }
        ]
    },
    {
    path: "/oauth-success",
    element: <OAuthSuccess />
    },
    {
        element: <GuestRoute>
            <GuestLayout />
                </GuestRoute>,
        
        children:[
            {
        path: "/login",
        element: <Login />
    },
    {
        path: "/register",
        element: <Register />
    },
    {
        path: "/forgot-password",
        element: <ForgotPassword />
    },
    {
    path: "/reset-password",
    element: <ResetPassword />
    }
        ]
    }
    ,
    {  
         path:'/dashboard',
        element: (
            <ProtectedRoute
                role="client" >
                <UserLayout />
            </ProtectedRoute>
        )
        ,
        children:[ 
            {
            path: "",
            element: <Dashboard />
                 },
            {
            path : 'profile',
            element : <UserProfile />
            },
            {
                path:'settings',
                element : <UserSettigns />
            },
             
            { path:'order/:id', element: <OrderDetails orderId={1} /> }, 
        ]

    }
   ,{
    path : '/admin',
    element :   <ProtectedRoute  role="admin">
                    <AdminLayout />
                </ProtectedRoute>
        ,
        children:[
            {
                path : '',
                element : <AdminDashboard />
            },
            {
                path : 'users',
                element : <AdminUsers />
            },
            {
                path : 'settings',
                element : <AdminSettings />
            },
            {
                path : 'products',
                element : <AdminProducts />
            },
            {
                path : 'categories',
                element : <AdminCategories />
            },
            {
                path : 'stock',
                element : <StockList />
            },
            {
                path : 'low-stock',
                element : <LowStock />
            },
            {
                path : 'stock-movements',
                element : <StockMovements />
            },
            {
                path : 'orders',
                element : <AdminOrders/>
            },
            {
                path : 'appointments',
                element : <AdminAppointments />
            },
            {
                path : 'tests',
                element : <AdminTests />
            }
        ]

   }
])

