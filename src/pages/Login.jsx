import React, { useContext, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../provider/AuthProvider';
import { FcGoogle } from 'react-icons/fc';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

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
                navigate(`${location.state ? location.state : '/'}`);
            })
            .catch((error) => {
                const errorCode = error.code;
                setError(errorCode);
            });
    };

    const handleGoogleLogin = () => {
        setError('');
        googleLogin()
            .then((result) => {
                const user = result.user;
                console.log(user.photoURL);
                navigate(`${location.state ? location.state : '/'}`);
            })
            .catch((error) => {
                const errorCode = error.code;
                setError(errorCode);
            });
    };
    return (
        <div className="flex justify-center min-h-screen items-center">
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
                <h2 className="font-semibold text-2xl text-center">
                    Login your account
                </h2>
                <form onSubmit={handleLogin} className="card-body">
                    <fieldset className="fieldset">
                        {/* email  */}
                        <label className="label">Email</label>
                        <input
                            name="email"
                            type="email"
                            className="input"
                            placeholder="Email"
                            required
                        />
                        {/* passowrd  */}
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

                        {error && (
                            <p className="text-red-400 text-xs">{error}</p>
                        )}

                        <button type="submit" className="btn btn-neutral mt-4">
                            Login
                        </button>
                        <button
                            onClick={handleGoogleLogin}
                            className="btn btn-secondary btn-outline w-full">
                            <FcGoogle size={24} /> Login with Google
                        </button>
                        <p className="font-semibold text-center pt-5">
                            Dont't Have An Account ?{' '}
                            <Link
                                className="text-secondary"
                                to="/auth/register">
                                Register
                            </Link>
                        </p>
                    </fieldset>
                </form>
            </div>
        </div>
    );
};

export default Login;
