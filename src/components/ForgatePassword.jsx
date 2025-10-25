import React, { useContext, useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../provider/AuthContext';
import toast, { Toaster } from 'react-hot-toast';

const ForgetPassword = () => {
    const { resetPassword } = useContext(AuthContext);
    const location = useLocation();
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (location.state?.email) setEmail(location.state.email);
    }, [location.state]);

    const handleReset = async (e) => {
        e.preventDefault();
        if (!email) {
            toast.error('❌ Please provide an email');
            return;
        }
        setLoading(true);

        try {
            await resetPassword(email);
            toast.success('✅ Password reset email sent! Check your Gmail.');
            navigate('/auth/login');
        } catch (err) {
            console.error(err);
            toast.error(`❌ Failed to send reset email: ${err.message}`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex justify-center items-center">
            <Toaster position="top-center" reverseOrder={false} />

            <div className="card bg-base-100 w-full max-w-sm shadow-2xl p-5">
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
                        disabled={loading}
                    />
                    <button
                        type="submit"
                        disabled={loading}
                        className="btn bg-linear-to-b from-[#9ffef9] to-[#b49ef9] text-black border-0 hover:btn-secondary mt-4 w-full">
                        {loading ? 'Sending...' : 'Reset Password'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ForgetPassword;
