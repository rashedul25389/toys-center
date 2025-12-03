import React, { useState, useContext } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import SliderSix from '../../assets/s-6.webp';
import { AuthContext } from '../../provider/AuthContext';
import toast, { Toaster } from 'react-hot-toast';

const UpdateToys = () => {
    const { user } = useContext(AuthContext);
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!user) {
            toast.error('❌ Please login first to subscribe!');
            setTimeout(() => {
                navigate('/auth/login', { state: { from: location.pathname } });
            }, 500);
            return;
        }

        setLoading(true);

        setTimeout(() => {
            setLoading(false);
            setEmail('');
            toast.success('🎉 Successfully subscribed to toy updates!');
        }, 1200);
    };

    return (
        <div
            className="relative flex flex-col items-center justify-center min-h-screen bg-cover bg-center"
            style={{ backgroundImage: `url(${SliderSix})` }}>
            {/* Toast */}
            <Toaster
                position="top-center"
                toastOptions={{
                    success: {
                        style: { background: '#34d399', color: 'white' },
                    },
                    error: {
                        style: { background: '#ef4444', color: 'white' },
                    },
                }}
            />

            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/50"></div>

            {/* Main Card */}
            <div
                className="relative w-full max-w-lg p-8 md:p-10 text-center rounded-2xl 
                shadow-xl bg-white/10 backdrop-blur-xl border border-white/20 z-10">
                <h2 className="text-white text-2xl md:text-3xl font-bold tracking-wide mb-6">
                    SUBSCRIBE FOR TOY UPDATES
                </h2>

                <p className="text-gray-200 mb-6 text-sm md:text-base">
                    Stay updated with the latest toys, offers & exclusive deals.
                </p>

                <form
                    onSubmit={handleSubmit}
                    className="flex flex-col items-center space-y-4">
                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        disabled={loading}
                        className="w-full max-w-sm h-12 px-4 text-white bg-black/40 
                        border border-white/20 rounded-md focus:outline-none 
                        focus:ring-2 focus:ring-[#b49ef9] placeholder-gray-300 
                        text-base disabled:opacity-50"
                    />

                    <button
                        type="submit"
                        disabled={loading}
                        className={`w-full max-w-sm h-12 text-black font-semibold 
                        rounded-md transition shadow-lg 
                        bg-linear-to-b from-[#9ffef9] to-[#b49ef9]
                        hover:opacity-90 hover:scale-[1.02] active:scale-95
                        ${
                            loading
                                ? 'opacity-50 cursor-not-allowed'
                                : 'cursor-pointer'
                        }`}>
                        {loading ? 'Subscribing...' : 'Subscribe'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default UpdateToys;
