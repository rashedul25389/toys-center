import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router';
import { useLoaderData } from 'react-router-dom';
import { AuthContext } from '../provider/AuthContext';

const ToyDetails = () => {
    const toy = useLoaderData();
    const [success, setSuccess] = useState('');
    const mainRating = toy.rating || 0;
    const [userRating, setUserRating] = useState(0);
    const { user } = useContext(AuthContext);
    console.log(user);
    const navigate = useNavigate();

    const handleTryNow = (e) => {
        e.preventDefault();
        setSuccess(
            `Thank you ${e.target.name.value}! Your request for "${toy.toyName}" is successful.`
        );
        e.target.reset();
    };

    const renderMainStars = () => {
        return [1, 2, 3, 4, 5].map((num) => (
            <span key={num} className="text-yellow-500 text-2xl">
                {num <= mainRating ? '★' : '☆'}
            </span>
        ));
    };

    const renderUserStars = () => {
        return [1, 2, 3, 4, 5].map((num) => (
            <button
                key={num}
                type="button"
                onClick={() => setUserRating(num)}
                className="text-2xl text-yellow-500 focus:outline-none">
                {num <= userRating ? '★' : '☆'}
            </button>
        ));
    };

    return (
        <div className="max-w-4xl mx-auto my-10 p-5 bg-linear-to-t from-[#9ffef9] to-[#b49ef9] rounded-2xl">
            <div className="card lg:card-side bg-base-100 shadow-xl rounded-xl overflow-hidden">
                <div className="flex justify-center items-center p-5">
                    <figure>
                        <img
                            src={toy.pictureURL}
                            alt={toy.toyName}
                            className="object-left-top object-scale-down"
                        />
                    </figure>
                </div>

                <div className="card-body bg-linear-to-b from-[#9ffef9] to-[#b49ef9]">
                    <h2 className="card-title text-3xl">{toy.toyName}</h2>
                    <p>
                        <strong>Seller:</strong> {toy.sellerName}
                    </p>
                    <p>
                        <strong>Email:</strong> {toy.sellerEmail}
                    </p>
                    <p>
                        <strong>Sub Category:</strong> {toy.subCategory}
                    </p>

                    {/* Main Rating */}
                    <p className="flex items-center gap-2 mt-2">
                        <strong>Main Rating:</strong> {renderMainStars()}
                        <span className="font-bold text-purple-700">
                            ({mainRating})
                        </span>
                    </p>

                    <p className="flex items-center gap-2 mt-1">
                        <strong>Your Rating:</strong> {renderUserStars()}
                    </p>

                    <p>
                        <strong>Available:</strong> {toy.availableQuantity}
                    </p>
                    <p>
                        <strong>Price:</strong> ${toy.price}
                    </p>
                    <p className="mt-2">{toy.description}</p>

                    <form onSubmit={handleTryNow} className="mt-5">
                        <h3 className="text-xl font-semibold mb-3">Try Now</h3>
                        <input
                            type="text"
                            name="name"
                            placeholder="Name"
                            className="input input-bordered w-full mb-3"
                            required
                        />
                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            className="input input-bordered w-full mb-3"
                            required
                        />
                        <button
                            type="submit"
                            className="btn bg-linear-to-b from-[#9ffef9] to-[#b49ef9] text-black border-0 hover:btn-secondary w-full">
                            Try Now
                        </button>
                    </form>

                    {success && (
                        <p className="text-white mt-3 font-semibold">
                            {success}
                        </p>
                    )}
                </div>
            </div>

            <div className="mt-5 flex justify-center items-center gap-5">
                <button
                    onClick={() => navigate('/')}
                    className="btn bg-linear-to-b from-[#9ffef9] to-[#8966f1] text-black border-0 hover:btn-secondary">
                    Go Back to Home
                </button>
                <button
                    onClick={() => navigate('/')}
                    className="btn bg-linear-to-b from-[#fc0909] to-[#866bd7] text-white border-0 hover:btn-secondary">
                    Buy Now
                </button>
            </div>
        </div>
    );
};

export default ToyDetails;
