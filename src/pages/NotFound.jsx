import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

const NotFound = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-center">
            <h1 className="text-6xl font-bold mb-4 text-red-600">404</h1>
            <p className="text-xl mb-6">Oops! Page not found.</p>
            <Link
                to="/"
                className="btn bg-linear-to-b from-[#9ffef9] to-[#b49ef9] text-black border-0 hover:btn-secondary">
                Go Back Home
            </Link>
            <Helmet>
                <title>Error 404 | Toy Center</title>
            </Helmet>
        </div>
    );
};

export default NotFound;
