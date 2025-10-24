import React, { useContext, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { FcGoogle } from 'react-icons/fc';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { AuthContext } from '../provider/AuthContext';

const Login = () => {
    const [error, setError] = useState('');
    const [showPass, setShowPass] = useState(false);
    const [emailValue, setEmailValue] = useState('');
    const { signIn, googleLogin } = useContext(AuthContext);

    const location = useLocation();
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;

        setEmailValue(email);

        signIn(email, password)
            .then((result) => {
                const user = result.user;
                console.log(user);
                navigate(location.state ? location.state : '/');
            })
            .catch((error) => {
                setError(error.code);
            });
    };

    const handleGoogleLogin = async () => {
        setError('');
        const loggedInUser = await googleLogin();
        if (loggedInUser) {
            navigate(location.state ? location.state : '/');
        }
    };

    return (
        <div className="flex justify-center flex-1 items-center my-5">
            <div className="card bg-base-100 w-full max-w-sm shadow-2xl pt-5">
                <h2 className="font-semibold text-2xl text-center">
                    Login to your account
                </h2>
                <form onSubmit={handleLogin} className="card-body">
                    <label className="label">Email</label>
                    <input
                        name="email"
                        type="email"
                        className="input"
                        placeholder="Email"
                        required
                    />

                    <label className="label">Password</label>
                    <div className="relative">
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

                    <div className="mt-2">
                        <Link
                            to="/auth/forget-password"
                            state={{ email: emailValue }}
                            className="link link-hover">
                            Forgot password?
                        </Link>
                    </div>

                    {error && <p className="text-red-400 text-xs">{error}</p>}

                    <button
                        type="submit"
                        className="btn bg-linear-to-b from-[#9ffef9] to-[#b49ef9] text-black border-0 hover:btn-secondary mt-4 w-full">
                        Login
                    </button>
                    <button
                        type="button"
                        onClick={handleGoogleLogin}
                        className="btn btn-secondary btn-outline mt-2 w-full">
                        <FcGoogle size={24} /> Login with Google
                    </button>

                    <p className="text-center pt-5">
                        Don't have an account?{' '}
                        <Link className="text-secondary" to="/auth/register">
                            Register
                        </Link>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default Login;
