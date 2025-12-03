import React, { useContext } from 'react';
import { Link, NavLink } from 'react-router-dom';
import UserIcon from '../assets/user.png';
import Logo from '../assets/kids-logo-o.png';
import { AuthContext } from '../provider/AuthContext';
import toast, { Toaster } from 'react-hot-toast';
import { FaShoppingCart } from 'react-icons/fa';
import CartContext from '../provider/CartContext';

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
                    {/* LEFT */}
                    <div className="navbar-start">
                        {/* MOBILE DROPDOWN */}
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
                                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-50 mt-3 w-52 p-2 shadow gap-3">
                                <li>
                                    <NavLink to="/">Home</NavLink>
                                </li>
                                <li>
                                    <NavLink to="/all-items">All Items</NavLink>
                                </li>
                                <li>
                                    <NavLink to="/about">About Us</NavLink>
                                </li>
                                <li>
                                    <NavLink to="/contact">Contact</NavLink>
                                </li>
                                <li>
                                    <NavLink to="/support">Support</NavLink>
                                </li>

                                {user && (
                                    <li>
                                        <NavLink to="/profile">
                                            My Profile
                                        </NavLink>
                                    </li>
                                )}
                            </ul>
                        </div>

                        {/* LOGO */}
                        <div className="max-w-[120px]">
                            <NavLink to="/">
                                <img src={Logo} alt="Toy Center" />
                            </NavLink>
                        </div>
                    </div>

                    {/* MIDDLE (DESKTOP MENU) */}
                    <div className="navbar-center hidden lg:flex">
                        <ul className="menu menu-horizontal gap-4">
                            <li>
                                <NavLink to="/">Home</NavLink>
                            </li>
                            <li>
                                <NavLink to="/all-items">All Items</NavLink>
                            </li>
                            <li>
                                <NavLink to="/about">About Us</NavLink>
                            </li>
                            <li>
                                <NavLink to="/contact">Contact</NavLink>
                            </li>
                            <li>
                                <NavLink to="/support">Support</NavLink>
                            </li>

                            {user && (
                                <li>
                                    <NavLink to="/profile">My Profile</NavLink>
                                </li>
                            )}
                        </ul>
                    </div>

                    {/* RIGHT */}
                    <div className="navbar-end flex items-center gap-4">
                        {/* CART */}
                        {cartCount > 0 && (
                            <div className="relative">
                                <FaShoppingCart className="text-2xl" />
                                <span className="badge badge-sm bg-red-500 text-white absolute -top-2 -right-2">
                                    {cartCount}
                                </span>
                            </div>
                        )}

                        {/* USER ICON */}
                        {user && !loading && (
                            <div
                                className="tooltip tooltip-bottom"
                                data-tip={user.displayName || 'User'}>
                                <img
                                    className="w-12 h-12 rounded-full border"
                                    src={user?.photoURL || UserIcon}
                                    alt="user"
                                />
                            </div>
                        )}

                        {/* AUTH BUTTONS */}
                        {loading ? (
                            <span className="w-6 h-6 border-4 border-transparent border-t-[#9ffef9] border-b-[#b49ef9] rounded-full animate-spin"></span>
                        ) : user ? (
                            <button
                                onClick={handleLogOut}
                                className="btn px-6 bg-linear-to-b from-[#9ffef9] to-[#b49ef9] text-[#2d00b5] border-0 hover:btn-secondary">
                                LogOut
                            </button>
                        ) : (
                            <>
                                <Link
                                    to="/auth/login"
                                    className="btn px-6 bg-linear-to-b from-[#9ffef9] to-[#b49ef9] text-[#2d00b5] border-0 hover:btn-secondary">
                                    Login
                                </Link>
                                <Link
                                    to="/auth/register"
                                    className="btn px-6 bg-linear-to-b from-[#9ffef9] to-[#b49ef9] text-[#2d00b5] border-0 hover:btn-secondary">
                                    Register
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Navbar;
