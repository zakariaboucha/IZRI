import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Public/home.jsx";
import Appointments from "../pages/Public/Appointments.jsx";
import Login from "../pages/guest/login.jsx";
import Register from "../pages/guest/register.jsx";
import Dashboard from "../pages/User/dashboard.jsx";
import PublicLayout from "../layouts/PublicLayout.jsx";
import GuestLayout from "../layouts/GuestLayout.jsx";
import UserLayout from "../layouts/UserLayout.jsx";
import ProtectedRoute from "../components/routes/ProtectedRoutes.jsx";
import GuestRoute from "../components/routes/GuestRoute.jsx";
import UserUserProfile from "../pages/User/Profile.jsx";
import UserSettigns from "../pages/User/Settings.jsx";
import UserNotifications from "../pages/User/Notifications.jsx";
import UserAppointments from "../pages/User/Appointments.jsx";
import UserOrders from "../pages/User/Orders.jsx";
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
import AdminNotifications from "../pages/admin/AdminNotifications.jsx";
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
import Checkout from "../pages/Checkout.jsx";
import CouponManager from "../components/admin/CouponManager.jsx";
import About from "../pages/Public/About.jsx";
import Contact from "../pages/Public/Contact.jsx";
import EyeTests from "../pages/Public/EyeTests.jsx";
import OffersPage from "../pages/Public/Offers.jsx";
import AdminOffers from "../pages/admin/AdminOffers.jsx";
import AdminProductAttributes from "../pages/admin/AdminProductAttributes.jsx";
import NotFound from "../pages/User/NotFound.jsx";

export const router = createBrowserRouter([
    {
        element: <PublicLayout />,
        children: [
            {
                path: "/",
                element: <Home />
            },
            {
                path: "/shop",
                element: <Products />
            },
            {
                path: "/product/:id",
                element: <ProductDetails />
            },
            {
                path: "/cart",
                element: <Cart />
            },
            {
                path: "/wishlist",
                element: <Wishlist />
            },
            {
                path: "/checkout",
                element: <Checkout />
            },
            {
                path: "/eye-tests",
                element: <EyeTests />
            },
            {
                path: "/appointments",
                element: <Appointments />
            },
            {
                path: "/about",
                element: <About />
            },
            {
                path: "/contact",
                element: <Contact />
            },
            {
                path: "/offers",
                element: <OffersPage />
            }
        ]
    },
    {
        path: "/order/:id",
        element: <OrderDetails />
    },
    {
        path: "*",
        element: <NotFound />
    },  
    {
        path: "/oauth-success",
        element: <OAuthSuccess />
    },
    {
        element: <GuestRoute>
            <GuestLayout />
        </GuestRoute>,

        children: [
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
        path: '/dashboard',
        element: (
            <ProtectedRoute
                role="client" >
                <UserLayout />
            </ProtectedRoute>
        )
        ,
        children: [
            {
                path: "",
                element: <Dashboard />
            },
            {
                path: 'profile',
                element: <UserUserProfile />
            },
            {
                path: 'appointments',
                element: <UserAppointments />
            },
            {
                path: 'orders',
                element: <UserOrders />
            },
            {
                path: 'settings',
                element: <UserSettigns />
            },
            {
                path: 'notifications',
                element: <UserNotifications />
            },

            { path: 'order/:id', element: <OrderDetails orderId={1} /> },
        ]

    }
    , {
        path: '/admin',
        element: <ProtectedRoute role="admin">
            <AdminLayout />
        </ProtectedRoute>
        ,
        children: [
            {
                path: '',
                element: <AdminDashboard />
            },
            {
                path: 'users',
                element: <AdminUsers />
            },
            {
                path: 'settings',
                element: <AdminSettings />
            },
            {
                path: 'products',
                element: <AdminProducts />
            },
            {
                path: 'categories',
                element: <AdminCategories />
            },
            {
                path: 'stock',
                element: <StockList />
            },
            {
                path: 'low-stock',
                element: <LowStock />
            },
            {
                path: 'stock-movements',
                element: <StockMovements />
            },
            {
                path: 'orders',
                element: <AdminOrders />
            },
            {
                path: 'appointments',
                element: <AdminAppointments />
            },
            {
                path: 'notifications',
                element: <AdminNotifications />
            },
            {
                path: 'tests',
                element: <AdminTests />
            },
            {
                path: 'coupons',
                element: <CouponManager />
            },
            {
                path: 'offers',
                element: <AdminOffers />
            },
            {
                path: 'product-attributes',
                element: <AdminProductAttributes />
            }
        ]

    }
])

