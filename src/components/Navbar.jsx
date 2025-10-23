import React, { use } from 'react';
import { Link, NavLink } from 'react-router';
// import userIcon from '../assets/user.png';
import Logo from '../assets/kids-logo-o.png';
import { AuthContext } from '../provider/AuthProvider';
const Navbar = () => {
    const { user, logOut } = use(AuthContext);
    const handleLogOut = () => {
        console.log('user trying to LogOut');
        logOut()
            .then(() => {
                alert('You Logged Out successfully');
            })
            .catch((error) => {
                console.log(error);
            });
    };
    return (
        <div className="bg-base-100 shadow-sm">
            <div className="navbar max-w-11/12 mx-auto p-0">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div
                            tabIndex={0}
                            role="button"
                            className="btn btn-ghost lg:hidden">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-5 w-5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor">
                                {' '}
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M4 6h16M4 12h8m-8 6h16"
                                />{' '}
                            </svg>
                        </div>
                        <ul
                            tabIndex="-1"
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow gap-5">
                            <li>
                                <NavLink to="/">Home</NavLink>
                            </li>
                            <li>
                                <NavLink to="/profile">My Profile</NavLink>
                            </li>
                        </ul>
                    </div>
                    <div className="w-30">
                        <NavLink to="/">
                            <img src={Logo} alt="Toy Center" />
                        </NavLink>
                    </div>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1  gap-5">
                        <li>
                            <NavLink to="/">Home</NavLink>
                        </li>
                        <li>
                            <NavLink to="/profile">My Profile</NavLink>
                        </li>
                    </ul>
                </div>
                <div className="navbar-end flex gap-5">
                    <div className="flex justify-center items-center">
                        {user && user.email}
                    </div>
                    <img
                        className="w-12 rounded-full"
                        src={`${user ? user.photoURL : ''}`}
                        alt=""
                    />
                    {user ? (
                        <button
                            onClick={handleLogOut}
                            className="btn btn-primary px-10 ">
                            LogOut
                        </button>
                    ) : (
                        <Link
                            to="/auth/login"
                            className="btn btn-primary px-10 ">
                            Login
                        </Link>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Navbar;
