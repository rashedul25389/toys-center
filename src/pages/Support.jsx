import React from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { MessageCircle, Phone, Mail, Headphones } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';

export default function Support() {
    const handleClick = (message) => {
        setTimeout(() => {
            toast.success(message);
        }, 50); // Ensures toast works in React 19 + Vite
    };

    return (
        <div className="max-w-6xl mx-auto px-6 my-20">
            <Toaster position="top-center" />

            {/* Header */}
            <div className="text-center mb-14">
                <h1 className="text-4xl font-extrabold text-purple-600 mb-4">
                    Support Center
                </h1>
                <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                    We're here to help you 24/7. Choose a support option below
                    and get instant assistance.
                </p>
            </div>

            {/* Support Options Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {/* Live Chat */}
                <motion.button
                    whileHover={{ scale: 1.05, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleClick('Live Chat Opening...')}
                    className="bg-linear-to-b from-[#9ffef9] to-[#b49ef9] shadow-lg p-6 rounded-2xl text-center border border-purple-200 hover:shadow-2xl transition-transform duration-200">
                    <MessageCircle className="w-12 h-12 mx-auto text-blue-500 mb-4" />
                    <h3 className="text-xl font-semibold text-purple-700">
                        Live Chat
                    </h3>
                    <p className="text-gray-600 mt-2 text-sm">
                        Instant support with our agents.
                    </p>
                </motion.button>

                {/* Email Support */}
                <motion.button
                    whileHover={{ scale: 1.05, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleClick('Email client opened!')}
                    className="bg-linear-to-b from-[#9ffef9] to-[#b49ef9] shadow-lg p-6 rounded-2xl text-center border border-purple-200 hover:shadow-2xl transition-transform duration-200">
                    <Mail className="w-12 h-12 mx-auto text-green-500 mb-4" />
                    <h3 className="text-xl font-semibold text-purple-700">
                        Email Support
                    </h3>
                    <p className="text-gray-600 mt-2 text-sm">
                        Send us your queries anytime.
                    </p>
                </motion.button>

                {/* Phone Support */}
                <motion.button
                    whileHover={{ scale: 1.05, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleClick('Calling support...')}
                    className="bg-linear-to-b from-[#9ffef9] to-[#b49ef9] shadow-lg p-6 rounded-2xl text-center border border-purple-200 hover:shadow-2xl transition-transform duration-200">
                    <Phone className="w-12 h-12 mx-auto text-red-500 mb-4" />
                    <h3 className="text-xl font-semibold text-purple-700">
                        Phone Support
                    </h3>
                    <p className="text-gray-600 mt-2 text-sm">
                        Call us directly for quick help.
                    </p>
                </motion.button>

                {/* Support Ticket */}
                <motion.button
                    whileHover={{ scale: 1.05, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleClick('Support ticket submitted!')}
                    className="bg-linear-to-b from-[#9ffef9] to-[#b49ef9] shadow-lg p-6 rounded-2xl text-center border border-purple-200 hover:shadow-2xl transition-transform duration-200">
                    <Headphones className="w-12 h-12 mx-auto text-purple-500 mb-4" />
                    <h3 className="text-xl font-semibold text-purple-700">
                        Support Ticket
                    </h3>
                    <p className="text-gray-600 mt-2 text-sm">
                        Submit a ticket & get email updates.
                    </p>
                </motion.button>
            </div>

            {/* Footer Text */}
            <div className="text-center mt-16 text-gray-500">
                <p className="text-sm">
                    We usually respond within 5-15 minutes.
                </p>
            </div>
        </div>
    );
}
