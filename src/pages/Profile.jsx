import React, { useContext } from 'react';
import { AuthContext } from '../provider/AuthProvider';

const Profile = () => {
    const { user } = useContext(AuthContext);

    return (
        <div className="max-w-3xl mx-auto bg-purple-100 p-10 rounded-lg shadow-xl my-15">
            <h2 className="text-2xl font-semibold mb-4">My Profile</h2>
            {user ? (
                <div className="flex items-center gap-6">
                    <img
                        src={user.photoURL}
                        alt={user.displayName}
                        className="w-24 h-24 rounded-full"
                    />
                    <div>
                        <p>
                            <strong>Name:</strong> {user.displayName}
                        </p>
                        <p>
                            <strong>Email:</strong> {user.email}
                        </p>
                    </div>
                </div>
            ) : (
                <p>No user data.</p>
            )}
        </div>
    );
};

export default Profile;
