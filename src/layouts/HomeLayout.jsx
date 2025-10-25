import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Outlet, useNavigation } from 'react-router';
import Loading from '../pages/Loading';

const HomeLayout = () => {
    const navigation = useNavigation();

    return (
        <div className="flex flex-col min-h-screen">
            <header className="sticky top-0 z-50 h-auto">
                <Navbar />
            </header>

            <main className="flex-1">
                {navigation.state === 'loading' ? <Loading /> : <Outlet />}
            </main>

            <footer>
                <Footer />
            </footer>
        </div>
    );
};

export default HomeLayout;
