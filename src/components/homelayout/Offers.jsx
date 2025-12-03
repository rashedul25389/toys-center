import React, { useEffect, useState } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import Loading from '../../pages/Loading';

const Offers = () => {
    const [toys, setToys] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/toys.json')
            .then((res) => res.json())
            .then((data) => {
                // Top 4 cheapest toys for special offers
                const cheapToys = data
                    .sort((a, b) => a.price - b.price)
                    .slice(0, 4);
                setToys(cheapToys);
                setLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    if (loading) return <Loading />;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
            <h2 className="text-4xl font-bold text-center text-purple-700 mb-12">
                Special Offers
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {toys.map((toy) => (
                    <motion.div
                        key={toy.toyId}
                        whileHover={{ scale: 1.05 }}
                        className="bg-linear-to-b from-pink-400 to-purple-400 text-white rounded-2xl shadow-lg overflow-hidden transition-shadow cursor-pointer flex flex-col">
                        {/* Toy Image */}
                        <img
                            src={toy.pictureURL}
                            alt={toy.toyName}
                            className="rounded-xl w-full max-h-120 md:max-h-100 lg:max-h-120 xl:max-h-60 object-center transition-transform duration-300 hover:scale-105"
                        />

                        {/* Toy Info */}
                        <div className="p-6 flex flex-col flex-1">
                            <h3 className="text-2xl font-semibold mb-2 truncate">
                                {toy.toyName}
                            </h3>
                            <p className="text-gray-100 mb-2">
                                Available: {toy.availableQuantity}
                            </p>
                            <p className="font-bold text-lg mb-4">
                                ${toy.price}
                            </p>

                            {/* View Details Button */}
                            <NavLink
                                to={`/toy/${toy.toyId}`}
                                className="mt-auto">
                                <button className="w-full bg-white text-purple-700 font-semibold py-2 rounded-lg hover:bg-purple-700 hover:text-white transition">
                                    View Details
                                </button>
                            </NavLink>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Offers;
