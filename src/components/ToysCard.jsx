import React from 'react';

const ToysCard = ({ toys }) => {
    return (
        <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow duration-300">
            <figure className="p-4 bg-purple-200">
                <img
                    src={toys.pictureURL} // thumbnail
                    alt={toys.toyName}
                    className="rounded-xl w-full object-fill  md:max-h-[380px]"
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
                    <button className="btn btn-secondary btn-sm">
                        View More
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ToysCard;
