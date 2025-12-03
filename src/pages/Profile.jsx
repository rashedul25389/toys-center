import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../provider/AuthContext';
import toast, { Toaster } from 'react-hot-toast';
import { Helmet } from 'react-helmet-async';
import UserIcon from '../assets/user.png';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';

const Profile = () => {
    const { user, updateUser } = useContext(AuthContext);
    const [name, setName] = useState('');
    const [photoURL, setPhotoURL] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        setName(user?.displayName || '');
        setPhotoURL(user?.photoURL || '');
    }, [user]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            await updateUser({ displayName: name, photoURL });
            toast.success('Profile updated successfully!');
        } catch (err) {
            console.error(err);
            toast.error('Failed to update profile.');
        } finally {
            setLoading(false);
        }
    };

    if (!user)
        return (
            <p className="text-center mt-20 text-red-500 font-semibold">
                No user data.
            </p>
        );

    return (
        <div className="min-h-screen bg-linear-to-b from-[#f0f4ff] to-[#e0e7ff] py-16">
            <Toaster position="top-center" reverseOrder={false} />
            <Helmet>
                <title>Profile | Toy Center</title>
            </Helmet>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="max-w-3xl mx-auto bg-linear-to-b from-[#9ffef9] to-[#b49ef9] shadow-2xl rounded-2xl p-10">
                <h2 className="text-3xl font-bold text-center mb-8 text-purple-700">
                    My Profile
                </h2>

                {/* User Info */}
                <div className="flex flex-col md:flex-row items-center md:items-start gap-6 mb-8">
                    <img
                        src={user.photoURL || UserIcon}
                        alt={user.displayName || 'User'}
                        className="w-28 h-28 md:w-32 md:h-32 rounded-full border-4 border-purple-300 object-cover shadow-lg"
                    />
                    <div className="flex-1 space-y-2">
                        <p className="text-lg font-medium">
                            <span className="text-purple-600">Name:</span>{' '}
                            {user.displayName || 'No Name'}
                        </p>
                        <p className="text-lg font-medium">
                            <span className="text-purple-600">Email:</span>{' '}
                            {user.email}
                        </p>
                    </div>
                </div>

                {/* Edit Form */}
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your name"
                        className="w-full border-2 border-purple-200 focus:border-purple-400 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-300 transition"
                    />
                    <input
                        type="text"
                        value={photoURL}
                        onChange={(e) => setPhotoURL(e.target.value)}
                        placeholder="Enter photo URL"
                        className="w-full border-2 border-purple-200 focus:border-purple-400 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-300 transition"
                    />
                    <motion.button
                        type="submit"
                        disabled={loading}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="btn bg-linear-to-b from-[#9ffef9] to-[#b49ef9] text-black border-0 hover:btn-secondary btn-lg">
                        {loading ? 'Saving...' : 'Save Changes'}
                    </motion.button>
                </form>
            </motion.div>
        </div>
    );
};

export default Profile;
