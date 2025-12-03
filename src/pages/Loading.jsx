import React from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const Loading = () => {
    return (
        <div className="w-full min-h-screen flex justify-center items-center bg-linear-to-b from-[#9ffef9] to-[#b49ef9]">
            <motion.div
                className="w-16 h-16 border-4 border-t-purple-700 border-b-purple-700 border-l-transparent border-r-transparent rounded-full"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
            />
        </div>
    );
};

export default Loading;
