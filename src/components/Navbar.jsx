import React, { useContext } from 'react';
import { Link, NavLink } from 'react-router-dom';
import userIcon from '../assets/user.png';
import Logo from '../assets/kids-logo-o.png';
import { AuthContext } from '../provider/AuthContext';
import toast, { Toaster } from 'react-hot-toast';
import { CartContext } from '../provider/CartContext';
import { FaShoppingCart } from 'react-icons/fa';

const Navbar = () => {
    const { user, loading, logOut } = useContext(AuthContext);
    const { cartCount } = useContext(CartContext);

    const handleLogOut = async () => {
        try {
            await logOut();
            toast.success('✅ You logged out successfully!');
        } catch (err) {
            console.error(err);
            toast.error('❌ Failed to logout');
        }
    };

    return (
        <div>
            <Toaster position="top-center" reverseOrder={false} />
            <div className="bg-base-100 shadow-sm shadow-[#9f62f2] sticky top-0 z-50 h-fit">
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
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M4 6h16M4 12h8m-8 6h16"
                                    />
                                </svg>
                            </div>
                            <ul
                                tabIndex={-1}
                                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-50 mt-3 w-52 p-2 shadow gap-5">
                                <li>
                                    <NavLink to="/">Home</NavLink>
                                </li>
                                <li>
                                    <NavLink to="/profile">My Profile</NavLink>
                                </li>
                            </ul>
                        </div>

                        <div className="max-w-[120px]">
                            <NavLink to="/">
                                <img src={Logo} alt="Toy Center" />
                            </NavLink>
                        </div>
                    </div>

                    <div className="navbar-center hidden lg:flex">
                        <ul className="menu menu-horizontal gap-4">
                            <li>
                                <NavLink to="/">Home</NavLink>
                            </li>
                            <li>
                                <NavLink to="/profile">My Profile</NavLink>
                            </li>
                        </ul>
                    </div>

                    <div className="navbar-end flex items-center gap-4">
                        {cartCount > 0 && (
                            <div className="relative">
                                <FaShoppingCart className="text-2xl" />
                                <span className="badge badge-sm bg-red-500 text-white absolute -top-2 -right-2">
                                    {cartCount}
                                </span>
                            </div>
                        )}

                        {user && !loading && (
                            <div
                                className="tooltip tooltip-bottom"
                                data-tip={user.displayName || 'User'}>
                                <img
                                    className="w-12 h-12 rounded-full border"
                                    src={user?.photoURL || userIcon}
                                    alt="user"
                                />
                            </div>
                        )}

                        {loading ? (
                            <span className="px-6 py-2">Loading...</span>
                        ) : user ? (
                            <button
                                onClick={handleLogOut}
                                className="btn px-6 bg-linear-to-b from-[#9ffef9] to-[#b49ef9] text-black border-0 transition-transform duration-300 hover:btn-secondary">
                                LogOut
                            </button>
                        ) : (
                            <Link
                                to="/auth/login"
                                className="btn bg-linear-to-b from-[#9ffef9] to-[#b49ef9] text-black border-0 transition-transform duration-300 hover:btn-secondary px-6">
                                Login
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Navbar;
