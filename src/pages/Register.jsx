import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { FcGoogle } from 'react-icons/fc';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { AuthContext } from '../provider/AuthContext';

const Register = () => {
    const { createUser, setUser, updateUser, googleLogin } =
        useContext(AuthContext);
    const [nameError, setNameError] = useState('');
    const [passError, setPassError] = useState('');
    const [showPass, setShowPass] = useState(false);

    const navigate = useNavigate();

    const handleRegister = (e) => {
        e.preventDefault();
        setNameError('');
        setPassError('');

        const form = e.target;
        const name = form.name.value;
        const photo = form.photo.value;
        const email = form.email.value;
        const password = form.password.value;

        if (name.length < 5) {
            return setNameError('Name should be more than 5 characters');
        }
        if (password.length < 6) {
            return setPassError('Password must be at least 6 characters long!');
        }
        if (!/[A-Z]/.test(password)) {
            return setPassError(
                'Password must contain at least 1 Uppercase letter!'
            );
        }
        if (!/[a-z]/.test(password)) {
            return setPassError(
                'Password must contain at least 1 Lowercase letter!'
            );
        }
        console.log({ name, photo, email, password });

        createUser(email, password)
            .then((result) => {
                const user = result.user;
                // console.log(user);
                updateUser({ displayName: name, photoURL: photo })
                    .then(() => {
                        setUser({
                            ...user,
                            displayName: name,
                            photoURL: photo,
                        });
                        navigate('/');
                    })
                    .catch((error) => {
                        console.log(error);
                        setUser(user);
                    });
            })
            .catch((error) => {
                alert(error);
            });
    };
    const handleGoogleLogin = () => {
        googleLogin()
            .then((result) => {
                const user = result.user;
                setUser(user);
                navigate('/');
            })
            .catch((error) => console.log(error));
    };
    return (
        <div className="flex justify-center flex-1 items-center my-5">
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl pt-5">
                <h2 className="font-semibold text-2xl text-center">
                    Register your account
                </h2>
                <form onSubmit={handleRegister} className="card-body">
                    <fieldset className="fieldset">
                        {/* Name  */}
                        <label className="label">Name</label>
                        <input
                            name="name"
                            type="text"
                            className="input"
                            placeholder="Name"
                            required
                        />

                        {nameError && (
                            <p className="text-xs text-error">{nameError}</p>
                        )}

                        {/* Photo URl  */}
                        <label className="label">Photo URl </label>
                        <input
                            name="photo"
                            type="text"
                            className="input"
                            placeholder="Photo URl"
                            required
                        />

                        {/* email  */}
                        <label className="label">Email</label>
                        <input
                            name="email"
                            type="email"
                            className="input"
                            placeholder="Email"
                            required
                        />

                        {/* password  */}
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
                        {passError && (
                            <p className="text-xs text-error">{passError}</p>
                        )}

                        <button
                            type="submit"
                            className="btn bg-linear-to-b from-[#9ffef9] to-[#b49ef9] text-black border-0 hover:btn-secondary mt-4">
                            Register
                        </button>
                        <button
                            onClick={handleGoogleLogin}
                            className="btn btn-secondary btn-outline w-full">
                            <FcGoogle size={24} /> Login with Google
                        </button>
                        <p className="font-semibold text-center pt-5">
                            Allready Have An Account ?{' '}
                            <Link className="text-secondary" to="/auth/login">
                                Login
                            </Link>
                        </p>
                    </fieldset>
                </form>
            </div>
        </div>
    );
};

export default Register;
