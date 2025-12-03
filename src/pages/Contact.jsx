import React, { useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';

const Contact = () => {
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);

        setTimeout(() => {
            setLoading(false);
            toast.success('Your message has been sent!');
            e.target.reset();
        }, 1200);
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="max-w-7xl mx-auto px-4 py-16">
            <Toaster position="top-center" />

            {/* Title Animation */}
            <motion.h2
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7 }}
                className="text-4xl font-bold text-center mb-10 bg-clip-text text-transparent bg-purple-600">
                Contact Us
            </motion.h2>

            {/* Main Container */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {/* Contact Form */}
                <motion.div
                    initial={{ x: -60, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.7 }}
                    viewport={{ once: true }}
                    className="bg-linear-to-b from-[#9ffef9] to-[#b49ef9] p-8 rounded-xl shadow-xl">
                    <h3 className="text-2xl font-semibold mb-4">
                        Send a Message
                    </h3>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="font-medium">Your Name</label>
                            <input
                                type="text"
                                name="name"
                                required
                                className="w-full px-4 py-3 mt-1 border rounded-md bg-white focus:ring-2 focus:ring-purple-500"
                                placeholder="Enter your name"
                            />
                        </div>

                        <div>
                            <label className="font-medium">Your Email</label>
                            <input
                                type="email"
                                name="email"
                                required
                                className="w-full px-4 py-3 mt-1 border rounded-md bg-white focus:ring-2 focus:ring-purple-500"
                                placeholder="Enter your email"
                            />
                        </div>

                        <div>
                            <label className="font-medium">Message</label>
                            <textarea
                                name="message"
                                required
                                rows="4"
                                className="w-full px-4 py-3 mt-1 border rounded-md bg-white focus:ring-2 focus:ring-purple-500"
                                placeholder="Write your message..."></textarea>
                        </div>

                        <motion.button
                            whileTap={{ scale: 0.95 }}
                            whileHover={{ scale: 1.02 }}
                            type="submit"
                            disabled={loading}
                            className={`w-full py-3 rounded-md text-gray-800 font-bold transition 
                            ${
                                loading
                                    ? 'bg-gray-500'
                                    : 'btn bg-linear-to-b from-[#9ffef9] to-[#b49ef9] text-black border-0 hover:btn-secondary btn-lg'
                            }`}>
                            {loading ? 'Sending...' : 'Send Message'}
                        </motion.button>
                    </form>
                </motion.div>

                {/* Contact Info + Map */}
                <motion.div
                    initial={{ x: 60, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.7 }}
                    viewport={{ once: true }}
                    className="bg-linear-to-t from-[#9ffef9] to-[#b49ef9] p-8 rounded-xl shadow-xl">
                    <h3 className="text-2xl font-semibold mb-4">
                        Our Information
                    </h3>

                    <p className="mb-3">
                        <strong>Address:</strong> 123 Toy Center Avenue, Dhaka,
                        Bangladesh
                    </p>

                    <p className="mb-3">
                        <strong>Phone:</strong> +880 1234-567890
                    </p>

                    <p className="mb-3">
                        <strong>Email:</strong> support@toycenter.com
                    </p>

                    <p className="mb-6">
                        <strong>Working Hours:</strong> Sun – Thu: 10 AM – 8 PM
                    </p>

                    {/* Map */}
                    <motion.iframe
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 1 }}
                        title="toy-center-map"
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.84529749082!2d90.39123987470532!3d23.753896188561838!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b8b689c01311%3A0xe59391e7cba3e3e5!2sDhaka!5e0!3m2!1sen!2sbd!4v1691500000000!5m2!1sen!2sbd"
                        width="100%"
                        height="250"
                        className="rounded-lg border"
                        allowFullScreen=""
                        loading="lazy"></motion.iframe>
                </motion.div>
            </div>
        </motion.div>
    );
};

export default Contact;
