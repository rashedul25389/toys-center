import React from 'react';
import { NavLink, useLoaderData } from 'react-router';
import ToysCard from '../ToysCard';

const PopularToys = () => {
    const allToys = useLoaderData();
    const popularToys = allToys.sort((a, b) => b.rating - a.rating).slice(0, 6);

    return (
        <div className="max-w-7xl mx-auto my-15">
            <h2 className="text-4xl font-bold mb-6 text-center">
                Popular Toys
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {popularToys.map((toys) => (
                    <ToysCard key={toys.toyId} toys={toys}></ToysCard>
                ))}
            </div>
            <div className="text-center mt-10">
                <NavLink to="/all-toys" className="btn btn-secondary btn-lg">
                    View All Toys
                </NavLink>
            </div>
        </div>
    );
};

export default PopularToys;
