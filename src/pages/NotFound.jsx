import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';

const NotFound = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-linear-to-b from-[#eef2ff] to-[#f8fafc] px-4">
            {/* 404 Animated */}
            <motion.h1
                initial={{ opacity: 0, scale: 0.5, y: -20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.7, type: 'spring' }}
                className="text-8xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-[#6366f1] to-[#a855f7] drop-shadow-lg">
                404
            </motion.h1>

            {/* Title Motion */}
            <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="text-2xl mt-2 text-gray-700 font-semibold tracking-wide">
                Oops! Page Not Found
            </motion.p>

            {/* Sub text Motion */}
            <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.7 }}
                className="text-gray-500 mt-2 max-w-md text-center">
                The page you are looking for might be removed, renamed, or
                temporarily unavailable.
            </motion.p>

            {/* Button Motion */}
            <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}>
                <motion.div
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}>
                    <Link
                        to="/"
                        className="mt-6 inline-block px-8 py-3 rounded-xl font-semibold text-black bg-linear-to-r from-[#9ffef9] to-[#b49ef9] shadow-lg hover:shadow-2xl duration-300">
                        Go Back Home
                    </Link>
                </motion.div>
            </motion.div>

            <Helmet>
                <title>Error 404 | Toy Center</title>
            </Helmet>
        </div>
    );
};

export default NotFound;
