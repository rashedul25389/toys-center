import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Outlet, useNavigation } from 'react-router';
import Loading from '../pages/Loading';

const AuthLayout = () => {
    const navigation = useNavigation();
    return (
        <div className="flex flex-col min-h-screen bg-base-200">
            <header className="sticky top-0 z-50">
                <Navbar />
            </header>
            <main className=" flex justify-center items-center flex-1 w-full px-4 py-5">
                {navigation.state === 'loading' ? <Loading /> : <Outlet />}
            </main>
            <footer>
                <Footer />
            </footer>
        </div>
    );
};

export default AuthLayout;
