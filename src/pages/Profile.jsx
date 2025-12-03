import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../provider/AuthContext';
import toast, { Toaster } from 'react-hot-toast';
import { Helmet } from 'react-helmet-async';
import UserIcon from '../assets/user.png';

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

    if (!user) return <p>No user data.</p>;

    return (
        <div className="max-w-3xl mx-auto bg-linear-to-b from-[#9ffef9] to-[#b49ef9] p-10 rounded-lg shadow-xl my-10">
            <Toaster position="top-center" reverseOrder={false} />
            <h2 className="text-2xl font-semibold mb-6">My Profile</h2>
            <div className="flex items-center gap-6 mb-6">
                <img
                    src={user.photoURL || UserIcon}
                    alt={user.displayName || 'User'}
                    className="w-24 h-24 rounded-full border"
                />
                <div>
                    <p>
                        <strong>Name:</strong> {user.displayName || 'No Name'}
                    </p>
                    <p>
                        <strong>Email:</strong> {user.email}
                    </p>
                </div>
            </div>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full border px-3 py-2 rounded"
                />
                <input
                    type="text"
                    value={photoURL}
                    onChange={(e) => setPhotoURL(e.target.value)}
                    placeholder="Enter photo URL"
                    className="w-full border px-3 py-2 rounded"
                />
                <button
                    type="submit"
                    disabled={loading}
                    className="btn bg-linear-to-b from-[#9ffef9] to-[#b49ef9] text-black border-0 hover:btn-secondary mt-2">
                    {loading ? 'Saving...' : 'Save Changes'}
                </button>
            </form>
            <Helmet>
                <title>Profile | Toy Center</title>
            </Helmet>
        </div>
    );
};

export default Profile;
