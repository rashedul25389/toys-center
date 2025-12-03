import React, { useState } from 'react';
import { useLoaderData } from 'react-router';
import ToysCard from '../ToysCard';
import toast from 'react-hot-toast';

const PopularToys = () => {
    const allToys = useLoaderData();
    const [showAll, setShowAll] = useState(false);

    let toysToShow = [];
    try {
        toysToShow = showAll
            ? allToys
            : allToys.sort((a, b) => b.rating - a.rating).slice(0, 8);
    } catch (error) {
        console.log(error);
        toast.error('Failed to load toys data!');
    }

    const handleShowAll = () => {
        setShowAll(true);
        toast.success('Showing all toys now!');
    };

    return (
        <div className="max-w-7xl mx-auto my-20 px-5">
            <h2 className="text-4xl font-bold mb-6 text-center text-purple-600">
                {showAll ? 'All Toys' : 'Popular Toys'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                {toysToShow.map((toys) => (
                    <ToysCard key={toys.toyId} toys={toys}></ToysCard>
                ))}
            </div>
            <div className="text-center mt-10">
                {!showAll && (
                    <button
                        onClick={handleShowAll}
                        className="btn bg-linear-to-b from-[#9ffef9] to-[#b49ef9] text-black border-0 hover:btn-secondary btn-lg">
                        View All Toys
                    </button>
                )}
            </div>
        </div>
    );
};

export default PopularToys;
