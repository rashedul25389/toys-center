import React, { useState, useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { FaHeart, FaCartPlus } from 'react-icons/fa';
import CartContext from '../provider/CartContext';

const ToysCard = ({ toys }) => {
    const [isCarted, setIsCarted] = useState(false);
    const [isWished, setIsWished] = useState(false);
    const { toggleCart } = useContext(CartContext);

    const handleAddToCart = () => {
        toggleCart(isCarted);
        setIsCarted(!isCarted);
    };

    const handleWishlist = () => {
        setIsWished(!isWished);
    };

    return (
        <div className="card bg-white shadow-xl hover:shadow-2xl transition-shadow duration-300 rounded-2xl flex flex-col">
            <figure className="p-4 bg-linear-to-b from-[#9ffef9] to-[#b49ef9] rounded-t-2xl flex justify-center items-center">
                <img
                    src={toys.pictureURL}
                    alt={toys.toyName}
                    className="rounded-xl w-full max-h-120 md:max-h-100 lg:max-h-120 xl:max-h-60 object-center transition-transform duration-300 hover:scale-105"
                />
            </figure>

            <div className="p-5 flex flex-col flex-1">
                <h2 className="font-bold text-xl md:text-2xl lg:text-2xl mb-2 truncate">
                    {toys.toyName}
                </h2>

                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center py-2 mb-2 gap-2 sm:gap-0">
                    <p className="font-semibold text-sm md:text-base">
                        Rating: {toys.rating} ⭐
                    </p>
                    <p className="font-semibold text-sm md:text-base">
                        Available: {toys.availableQuantity}
                    </p>
                </div>

                <p className="font-bold text-lg md:text-xl mb-4">
                    ${toys.price}
                </p>

                <div className="flex justify-between flex-col sm:flex-row gap-2 mt-auto w-full">
                    <button
                        onClick={handleWishlist}
                        className={`btn btn-sm w-full sm:w-auto flex-1 text-white hover:btn-secondary border-0 ${
                            isWished ? 'bg-red-600' : 'bg-pink-400'
                        }`}>
                        <FaHeart className="mr-2" /> Wish
                    </button>

                    <button
                        onClick={handleAddToCart}
                        className={`btn btn-sm w-full sm:w-auto flex-1 text-white hover:btn-secondary border-0 ${
                            isCarted ? 'bg-green-700' : 'bg-green-500'
                        }`}>
                        <FaCartPlus className="mr-2" /> Cart
                    </button>

                    <NavLink to={`/toy/${toys.toyId}`}>
                        <button className="btn btn-sm w-full sm:w-auto bg-linear-to-b from-[#9ffef9] to-[#b49ef9] text-black hover:btn-secondary border-0">
                            See More
                        </button>
                    </NavLink>
                </div>
            </div>
        </div>
    );
};

export default ToysCard;
