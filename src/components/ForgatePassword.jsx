import React, { useContext, useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../provider/AuthProvider';

const ForgetPassword = () => {
    const { resetPassword } = useContext(AuthContext);
    const location = useLocation();
    const navigate = useNavigate();

    // Login থেকে আসা email auto-fill
    const [email, setEmail] = useState('');

    useEffect(() => {
        if (location.state?.email) {
            setEmail(location.state.email);
        }
    }, [location.state]);

    const handleReset = (e) => {
        e.preventDefault();
        if (!email) return alert('Please provide an email');

        resetPassword(email)
            .then(() => {
                alert('Password reset email sent! Check your Gmail.');
                navigate('/auth/login'); // ✅ Reset হয়ে Login page এ redirect
            })
            .catch((err) => {
                console.error(err);
                alert('Failed to send reset email: ' + err.message);
            });
    };

    return (
        <div className="flex justify-center min-h-screen items-center">
            <div className="card bg-base-100 w-full max-w-sm shadow-2xl py-5">
                <h2 className="font-semibold text-2xl text-center mb-4">
                    Reset Your Password
                </h2>
                <form onSubmit={handleReset} className="card-body">
                    <label className="label">Email</label>
                    <input
                        type="email"
                        className="input"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <button
                        type="submit"
                        className="btn btn-primary mt-4 w-full">
                        Reset Password
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ForgetPassword;
