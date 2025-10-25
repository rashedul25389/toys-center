import React, { useContext, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FcGoogle } from 'react-icons/fc';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { AuthContext } from '../provider/AuthContext';
import toast, { Toaster } from 'react-hot-toast';
import { Helmet } from 'react-helmet-async';

const Register = () => {
    const { createUser, setUser, updateUser, googleLogin } =
        useContext(AuthContext);
    const [showPass, setShowPass] = useState(false);
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from || '/';
    const handleRegister = async (e) => {
        e.preventDefault();
        setLoading(true);

        const form = e.target;
        const name = form.name.value;
        const photo = form.photo.value;
        const email = form.email.value;
        const password = form.password.value;

        if (name.length < 5) {
            toast.error('❌ Name should be more than 5 characters');
            setLoading(false);
            return;
        }
        if (password.length < 6) {
            toast.error('❌ Password must be at least 6 characters long!');
            setLoading(false);
            return;
        }
        if (!/[A-Z]/.test(password)) {
            toast.error(
                '❌ Password must contain at least 1 uppercase letter!'
            );
            setLoading(false);
            return;
        }
        if (!/[a-z]/.test(password)) {
            toast.error(
                '❌ Password must contain at least 1 lowercase letter!'
            );
            setLoading(false);
            return;
        }

        try {
            const result = await createUser(email, password);
            const user = result.user;

            await updateUser({ displayName: name, photoURL: photo });
            setUser({ ...user, displayName: name, photoURL: photo });

            toast.success('🎉 Registration successful!');
            navigate(from, { replace: true });
        } catch (err) {
            toast.error('❌ Registration failed! ' + err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleLogin = async () => {
        setLoading(true);
        try {
            const result = await googleLogin();
            if (result) {
                setUser(result);
                toast.success('🎉 Logged in with Google!');
                navigate(from, { replace: true });
            }
        } catch (err) {
            toast.error('❌ Google login failed! ' + err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex justify-center flex-1 items-center my-5">
            <Toaster position="top-center" reverseOrder={false} />
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl pt-5">
                <h2 className="font-semibold text-2xl text-center">
                    Register your account
                </h2>
                <form onSubmit={handleRegister} className="card-body">
                    <fieldset className="fieldset">
                        <label className="label">Name</label>
                        <input
                            name="name"
                            type="text"
                            className="input w-full"
                            placeholder="Name"
                            required
                        />

                        <label className="label">Photo URL</label>
                        <input
                            name="photo"
                            type="text"
                            className="input w-full"
                            placeholder="Photo URL"
                            required
                        />

                        <label className="label">Email</label>
                        <input
                            name="email"
                            type="email"
                            className="input w-full"
                            placeholder="Email"
                            required
                        />

                        <label className="label">Password</label>
                        <div className="relative w-full">
                            <input
                                name="password"
                                type={showPass ? 'text' : 'password'}
                                className="input w-full"
                                placeholder="Password"
                                required
                            />
                            <span
                                onClick={() => setShowPass(!showPass)}
                                className="absolute right-3 top-3 cursor-pointer text-gray-500 text-xl">
                                {showPass ? <FaEyeSlash /> : <FaEye />}
                            </span>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className={`btn bg-linear-to-b from-[#9ffef9] to-[#b49ef9] text-black border-0 hover:btn-secondary mt-4 w-full ${
                                loading ? 'loading' : ''
                            }`}>
                            {loading ? 'Registering...' : 'Register'}
                        </button>

                        <button
                            type="button"
                            onClick={handleGoogleLogin}
                            disabled={loading}
                            className="btn btn-secondary btn-outline w-full mt-2">
                            <FcGoogle size={24} /> Login with Google
                        </button>

                        <p className="font-semibold text-center pt-5">
                            Already have an account?{' '}
                            <Link className="text-secondary" to="/auth/login">
                                Login
                            </Link>
                        </p>
                    </fieldset>
                </form>
            </div>
            <Helmet>
                <title>Register | Toy Center</title>
            </Helmet>
        </div>
    );
};

export default Register;
