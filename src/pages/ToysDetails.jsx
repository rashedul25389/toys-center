import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { useLoaderData } from 'react-router-dom';

const ToyDetails = () => {
    const toy = useLoaderData();
    const [success, setSuccess] = useState('');
    const navigate = useNavigate();

    const handleTryNow = (e) => {
        e.preventDefault();
        setSuccess(
            `Thank you ${e.target.name.value}! Your request for "${toy.toyName}" is successful.`
        );
        e.target.reset();
    };

    const handleGoBack = () => {
        navigate('/');
    };

    return (
        <div className="max-w-4xl mx-auto my-10 p-5 bg-purple-200 rounded-xl">
            <div className="card lg:card-side bg-base-100 shadow-xl rounded-xl overflow-hidden">
                <div className=" flex justify-center items-center  p-5">
                    <figure className="">
                        <img
                            src={toy.pictureURL}
                            alt={toy.toyName}
                            className="object-left-top object-scale-down bg-no-"
                        />
                    </figure>
                </div>
                <div className="card-body bg-green-100">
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
                    <p>
                        <strong>Rating:</strong> {toy.rating} ⭐
                    </p>
                    <p>
                        <strong>Available:</strong> {toy.availableQuantity}
                    </p>
                    <p>
                        <strong>Price:</strong> ${toy.price}
                    </p>
                    <p className="mt-2">{toy.description}</p>

                    {/* Try Now Form */}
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
                            className="btn btn-primary w-full">
                            Try Now
                        </button>
                    </form>

                    {success && (
                        <p className="text-green-500 mt-3 font-semibold">
                            {success}
                        </p>
                    )}
                </div>
            </div>
            <div className="mt-5 flex justify-center items-center">
                <button onClick={handleGoBack} className="btn btn-secondary">
                    Go Back to Home
                </button>
            </div>
        </div>
    );
};

export default ToyDetails;
