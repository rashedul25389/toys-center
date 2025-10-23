import React, { useContext } from 'react';
import { Link, NavLink } from 'react-router';
import Logo from '../assets/kids-logo-o.png';
import { AuthContext } from '../provider/AuthProvider';

const Navbar = () => {
    const { user, logOut } = useContext(AuthContext);

    const handleLogOut = () => {
        logOut()
            .then(() => alert('You Logged Out successfully'))
            .catch((err) => console.log(err));
    };


    return (
        <div className="bg-base-100 shadow-sm">
            <div className="navbar max-w-7xl mx-auto px-4">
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
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-11 mt-3 w-52 p-2 shadow gap-5">
                            <li>
                                <NavLink to="/">Home</NavLink>
                            </li>
                            <li>
                                <NavLink to="/profile">My Profile</NavLink>
                            </li>
                        </ul>
                    </div>
                                        <div className="max-w-30">
                        <NavLink to="/">
                            <img src={Logo} alt="Toy Center" />
                        </NavLink>
                    </div>
                </div>

                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal gap-4">
                        <li>
                            <NavLink to="/">
                                Home
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/profile">
                                My Profile
                            </NavLink>
                        </li>
                    </ul>
                </div>

                <div className="navbar-end flex items-center gap-4">
                    <div className="flex justify-center items-center max-md:hidden">
                        {user && user.email}
                    </div>
                    <div
                        className="tooltip tooltip-bottom"
                        data-tip={user ? user.displayName : ''}>
                        <img
                            className="w-12 h-12 rounded-full border"
                            src={user && user.photoURL ? user.photoURL : ''}
                            alt="user"
                        />
                    </div>

                    {user ? (
                        <button
                            onClick={handleLogOut}
                            className="btn btn-primary px-6">
                            LogOut
                        </button>
                    ) : (
                        <Link to="/auth/login" className="btn btn-primary px-6">
                            Login
                        </Link>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Navbar;
