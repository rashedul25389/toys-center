import React, { useState, useContext } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import SliderSix from '../../assets/s-6.webp';
import { AuthContext } from '../../provider/AuthContext';

const UpdateToys = () => {
    const { user } = useContext(AuthContext);
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const navigate = useNavigate();
    const location = useLocation(); // current page

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!user) {
            // Safe redirect to login with current location
            navigate('/auth/login', { state: { from: location.pathname } });
            return;
        }

        setLoading(true);
        setMessage('');

        setTimeout(() => {
            setMessage('🎉 Successfully subscribed to toy updates!');
            setEmail('');
            setLoading(false);
            setTimeout(() => setMessage(''), 4000);
        }, 1200);
    };

    return (
        <div
            className="relative flex items-center justify-center h-[600px] bg-cover bg-center mt-20"
            style={{ backgroundImage: `url(${SliderSix})` }}>
            <div className="absolute inset-0 bg-black/40"></div>

            <div className="relative w-full max-w-lg p-6 md:p-10 text-center rounded-lg shadow-2xl bg-black/80 z-10">
                <h2 className="text-white text-xl md:text-2xl font-sans font-bold uppercase tracking-wider mb-6">
                    SUBSCRIBE TO GET THE LATEST TOYS UPDATES
                </h2>

                <form
                    onSubmit={handleSubmit}
                    className="flex flex-col items-center space-y-4">
                    <input
                        type="email"
                        placeholder="Email Address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        disabled={loading}
                        className="w-full max-w-sm h-12 px-4 py-2 text-white bg-gray-900 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 placeholder-gray-400 text-base disabled:opacity-50"
                    />

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full max-w-sm h-12 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-md transition disabled:bg-gray-500 disabled:cursor-not-allowed shadow-lg transform hover:scale-[1.01]">
                        {loading ? 'Subscribing...' : 'Submit'}
                    </button>
                </form>

                {message && (
                    <p
                        className={`mt-4 font-semibold ${
                            message.includes('🎉')
                                ? 'text-green-400'
                                : 'text-red-400'
                        }`}>
                        {message}
                    </p>
                )}
            </div>
        </div>
    );
};

export default UpdateToys;
