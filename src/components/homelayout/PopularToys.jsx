import React, { useState } from 'react';
import { NavLink, useLoaderData } from 'react-router';
import ToysCard from '../ToysCard';

const PopularToys = () => {
    const allToys = useLoaderData();
    const [showAll, setShowAll] = useState(false);
    const toysToShow = showAll
        ? allToys
        : allToys.sort((a, b) => b.rating - a.rating).slice(0, 6);

    return (
        <div className="max-w-7xl mx-auto my-20">
            <h2 className="text-4xl font-bold mb-6 text-center">
                Popular Toys
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {toysToShow.map((toys) => (
                    <ToysCard key={toys.toyId} toys={toys}></ToysCard>
                ))}
            </div>
            <div className="text-center mt-10">
                {!showAll && (
                    <button
                        onClick={() => setShowAll(true)}
                        className="btn btn-secondary btn-lg">
                        View All Toys
                    </button>
                )}
            </div>
        </div>
    );
};

export default PopularToys;
