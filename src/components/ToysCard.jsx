import React from 'react';
import { NavLink } from 'react-router';

const ToysCard = ({ toys }) => {
    return (
        <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow duration-300 max-xl:mx-5 rounded-2xl">
            <figure className="p-4 bg-linear-to-b from-[#9ffef9] to-[#b49ef9]">
                <img
                    src={toys.pictureURL}
                    alt={toys.toyName}
                    className="rounded-xl w-full object-fill  md:max-h-[360px] transition-transform duration-300 hover:scale-105"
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
                <div className="card-actions justify-between items-center">
                    <p className="font-bold text-lg">${toys.price}</p>
                    <div>
                        <NavLink to={`/toy/${toys.toyId}`}>
                            <button className="btn btn-sm bg-linear-to-b from-[#9ffef9] to-[#b49ef9] text-black border-0 hover:btn-secondary">
                                View More
                            </button>
                        </NavLink>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ToysCard;
