import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../provider/AuthContext';

const Profile = () => {
    const { user, updateUser } = useContext(AuthContext);

    const [name, setName] = useState(user?.displayName || '');
    const [photoURL, setPhotoURL] = useState(user?.photoURL || '');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        setName(user?.displayName || '');
        setPhotoURL(user?.photoURL || '');
        console.log(user.photoURL);
    }, [user]);

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);

        updateUser({ displayName: name, photoURL })
            .then(() => {
                setMessage('Profile updated successfully!');
            })
            .catch((err) => {
                console.error(err);
                setMessage('Failed to update profile.');
            })
            .finally(() => setLoading(false));
    };

    return (
        <div className="max-w-3xl mx-auto bg-linear-to-b from-[#9ffef9] to-[#b49ef9] p-10 rounded-lg shadow-xl my-10">
            <h2 className="text-2xl font-semibold mb-6">My Profile</h2>

            {user ? (
                <>
                    <div className="flex items-center gap-6 mb-6">
                        <img
                            src={user.photoURL || '/default-user.png'}
                            alt={user.displayName || 'User'}
                            className="w-24 h-24 rounded-full border"
                        />
                        <div>
                            <p>
                                <strong>Name:</strong>{' '}
                                {user.displayName || 'No Name'}
                            </p>
                            <p>
                                <strong>Email:</strong> {user.email}
                            </p>
                        </div>
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="flex flex-col gap-4">
                        <div>
                            <label className="block font-medium mb-1">
                                Add Name
                            </label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Enter your name"
                                className="w-full border px-3 py-2 rounded"
                            />
                        </div>

                        <div>
                            <label className="block font-medium mb-1">
                                Add Photo URL
                            </label>
                            <input
                                type="text"
                                value={photoURL}
                                onChange={(e) => setPhotoURL(e.target.value)}
                                placeholder="Enter photo URL"
                                className="w-full border px-3 py-2 rounded"
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn bg-linear-to-b from-[#9ffef9] to-[#b49ef9] text-black border-0 hover:btn-secondary mt-2"
                            disabled={loading}>
                            {loading ? 'Saving...' : 'Save Changes'}
                        </button>
                    </form>

                    {message && (
                        <p className="mt-4 text-green-600">{message}</p>
                    )}
                </>
            ) : (
                <p>No user data.</p>
            )}
        </div>
    );
};

export default Profile;
