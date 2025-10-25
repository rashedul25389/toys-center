import { createBrowserRouter } from 'react-router-dom';
import HomeLayout from '../layouts/HomeLayout';
import AuthLayout from '../layouts/AuthLayout';
import Home from '../pages/Home';
import Login from '../pages/Login';
import Register from '../pages/Register';
import Profile from '../pages/Profile';
import PrivateRoute from '../provider/PrivateRoute';
import ToyDetails from '../pages/ToysDetails';
import ForgetPassword from '../components/ForgatePassword';
import NotFound from '../pages/NotFound';
import Loading from '../pages/Loading';

const Router = createBrowserRouter([
    {
        path: '/',
        element: <HomeLayout />,
        children: [
            {
                index: true,
                element: <Home />,

                loader: () => fetch('/toys.json'),
                hydrateFallbackElement: <Loading />,
            },
            {
                path: 'toy/:toyId',
                element: (
                    <PrivateRoute>
                        <ToyDetails />
                    </PrivateRoute>
                ),
                loader: async ({ params }) => {
                    const res = await fetch('/toys.json');
                    const toys = await res.json();
                    return toys.find(
                        (toy) => toy.toyId === parseInt(params.toyId)
                    );
                },
                hydrateFallbackElement: <Loading />,
            },
            {
                path: 'profile',
                element: (
                    <PrivateRoute>
                        <Profile />
                    </PrivateRoute>
                ),
            },
        ],
    },
    {
        path: '/auth',
        element: <AuthLayout />,
        children: [
            { path: 'login', element: <Login /> },
            { path: 'register', element: <Register /> },
            { path: 'forget-password', element: <ForgetPassword /> },
        ],
    },
    // 404 route outside of HomeLayout so Navbar/Footer won't show
    { path: '*', element: <NotFound /> },
]);

export default Router;
