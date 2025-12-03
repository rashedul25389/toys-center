import React from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import TeamMember from '../assets/team-member.png';

const About = () => {
    return (
        <div className="max-w-7xl mx-auto px-4 py-16">
            {/* Header Section */}
            <div className="text-center mb-16">
                <motion.h1
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl md:text-5xl font-bold text-purple-600">
                    About Us
                </motion.h1>
                <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                    We bring joy and imagination to life through high-quality
                    toys that inspire creativity, learning, and endless fun for
                    children of all ages.
                </p>
            </div>

            {/* Mission + Vision Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-20">
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="bg-white shadow-lg rounded-2xl p-8 border border-purple-100">
                    <h2 className="text-2xl font-semibold mb-4 text-purple-500">
                        Our Mission
                    </h2>
                    <p className="text-gray-700 leading-relaxed">
                        Our mission is to create safe, educational, and
                        innovative toys that help children explore their
                        creativity. We believe that play is the foundation of
                        learning, and we aim to deliver products that parents
                        trust and kids love.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="bg-white shadow-lg rounded-2xl p-8 border border-purple-100">
                    <h2 className="text-2xl font-semibold mb-4 text-purple-500">
                        Our Vision
                    </h2>
                    <p className="text-gray-700 leading-relaxed">
                        Our vision is to become the world’s most trusted toy
                        marketplace, where quality meets creativity. We aim to
                        support future generations by offering toys that
                        encourage learning, imagination, and confidence.
                    </p>
                </motion.div>
            </div>

            {/* Team Section */}
            <div className="text-center mb-10">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="text-3xl font-bold text-purple-600">
                    Meet Our Team
                </motion.h2>
                <p className="text-gray-600 mt-2">
                    A passionate group dedicated to building a better and
                    brighter world of toys.
                </p>
            </div>

            {/* Team Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
                {[1, 2, 3].map((item) => (
                    <motion.div
                        key={item}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        className="bg-white shadow-xl rounded-2xl p-6 text-center border border-purple-100">
                        <div className="w-32 h-32 mx-auto rounded-full bg-purple-200 mb-4">
                            <img
                                src={TeamMember}
                                alt=""
                                className="rounded-full"
                            />
                        </div>
                        <h3 className="text-xl font-semibold mt-4">
                            Team Member {item}
                        </h3>
                        <p className="text-gray-600 text-sm">
                            Toy Designer & Developer
                        </p>
                    </motion.div>
                ))}
            </div>

            {/* Footer Message */}
            <div className="text-center mt-16">
                <p className="text-gray-700 max-w-xl mx-auto">
                    Thank you for visiting our store! We hope our products bring
                    joy, learning, and unforgettable memories for your little
                    ones.
                </p>
            </div>
        </div>
    );
};

export default About;
