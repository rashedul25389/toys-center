import React, { useContext, useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { FcGoogle } from 'react-icons/fc';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { AuthContext } from '../provider/AuthContext';
import toast, { Toaster } from 'react-hot-toast';
import { Helmet } from 'react-helmet-async';

const Login = () => {
    const [error, setError] = useState('');
    const [showPass, setShowPass] = useState(false);
    const [loading, setLoading] = useState(false);
    const [emailValue, setEmailValue] = useState('');
    const { signIn, googleLogin } = useContext(AuthContext);

    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, []);

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;
        setEmailValue(email);

        try {
            await signIn(email, password);
            toast.success('🎉 Login successful!');
            navigate(location.state?.from || '/', {
                replace: true,
                scroll: { top: 0 },
            });
        } catch (err) {
            console.error(err);
            setError(err.code);
            toast.error(`❌ ${err.code}`);
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleLogin = async () => {
        setError('');
        setLoading(true);

        try {
            await googleLogin();
            toast.success('🎉 Login successful with Google!');
            navigate(location.state?.from || '/', {
                replace: true,
                scroll: { top: 0 },
            });
        } catch (err) {
            console.error(err);
            setError(err.message);
            toast.error(`❌ ${err.message}`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex justify-center flex-1 items-center my-5">
            <Toaster position="top-center" reverseOrder={false} />
            <div className="card bg-base-100 w-full max-w-sm shadow-2xl p-5">
                <h2 className="font-semibold text-2xl text-center mb-4">
                    Login to your account
                </h2>

                <form onSubmit={handleLogin} className="card-body">
                    <label className="label">Email</label>
                    <input
                        name="email"
                        type="email"
                        className="input w-full"
                        placeholder="Email"
                        required
                        disabled={loading}
                    />

                    <label className="label">Password</label>
                    <div className="relative">
                        <input
                            name="password"
                            type={showPass ? 'text' : 'password'}
                            className="input w-full pr-10"
                            placeholder="Password"
                            required
                            disabled={loading}
                        />
                        <span
                            onClick={() => setShowPass(!showPass)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-500 text-lg">
                            {showPass ? <FaEyeSlash /> : <FaEye />}
                        </span>
                    </div>

                    <div className="mt-2">
                        <Link
                            to="/auth/forget-password"
                            state={{ email: emailValue }}
                            className="link link-hover w-full">
                            Forgot password?
                        </Link>
                    </div>

                    {error && (
                        <p className="text-red-400 text-xs mt-1">{error}</p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="btn bg-linear-to-b from-[#9ffef9] to-[#b49ef9] text-black border-0 hover:btn-secondary mt-4 w-full">
                        {loading ? 'Logging in...' : 'Login'}
                    </button>

                    <button
                        type="button"
                        onClick={handleGoogleLogin}
                        disabled={loading}
                        className="btn btn-secondary btn-outline mt-2 w-full flex items-center justify-center gap-2">
                        {loading ? (
                            'Please wait...'
                        ) : (
                            <>
                                <FcGoogle size={24} /> Login with Google
                            </>
                        )}
                    </button>

                    <p className="text-center pt-5">
                        Don't have an account?{' '}
                        <Link className="text-secondary" to="/auth/register">
                            Register
                        </Link>
                    </p>
                </form>
            </div>

            <Helmet>
                <title>Login | Toy Center</title>
            </Helmet>
        </div>
    );
};

export default Login;
