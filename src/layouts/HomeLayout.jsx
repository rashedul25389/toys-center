import React from 'react';
import Navbar from '../components/Navbar';
import { Outlet } from 'react-router';
import Footer from '../components/Footer';

const HomeLayout = () => {
    return (
        <div>
            <header>
                <nav className="">
                    <Navbar></Navbar>
                </nav>
            </header>
            <main className="w-11/12 mx-auto my-3">
                <section className="main">
                    <Outlet></Outlet>
                </section>
            </main>
            <footer>
                <Footer></Footer>
            </footer>
        </div>
    );
};

export default HomeLayout;
