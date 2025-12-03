import React, { useState, useContext } from 'react';
import { CartContext } from '../provider/CartContext';
import { NavLink } from 'react-router';
import { FaHeart, FaCartPlus } from 'react-icons/fa';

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
        <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow duration-300 max-xl:mx-5 rounded-2xl">
            <figure className="p-4 bg-linear-to-b from-[#9ffef9] to-[#b49ef9]">
                <img
                    src={toys.pictureURL}
                    alt={toys.toyName}
                    className="rounded-xl w-full object-fill md:max-h-[360px] transition-transform duration-300 hover:scale-105"
                />
            </figure>

            <div className="p-5">
                <h2 className="font-bold text-2xl">{toys.toyName}</h2>
                <div className="flex justify-between items-center py-4">
                    <p className="font-semibold">Rating: {toys.rating} ⭐</p>
                    <p className="font-semibold">
                        Available: {toys.availableQuantity}
                    </p>
                </div>

                <p className="font-bold text-lg mb-3">${toys.price}</p>

                <div className="flex justify-between gap-2 items-center">
                    <button
                        onClick={handleWishlist}
                        className={`btn btn-sm text-white hover:btn-secondary border-0 ${
                            isWished ? 'bg-red-600' : 'bg-pink-400'
                        }`}>
                        <FaHeart /> Wish
                    </button>

                    <button
                        onClick={handleAddToCart}
                        className={`btn btn-sm text-white hover:btn-secondary border-0 ${
                            isCarted ? 'bg-green-700' : 'bg-green-500'
                        }`}>
                        <FaCartPlus /> Cart
                    </button>

                    <NavLink to={`/toy/${toys.toyId}`}>
                        <button className="btn btn-sm  bg-linear-to-b from-[#9ffef9] to-[#b49ef9] text-black hover:btn-secondary border-0">
                            View
                        </button>
                    </NavLink>
                </div>
            </div>  
        </div>
    );
};

export default ToysCard;
