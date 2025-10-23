import React from 'react';
import { useLoaderData } from 'react-router-dom';
import ToysCard from '../components/ToysCard';

const AllToys = () => {
    const toysData = useLoaderData(); // loader থেকে data পাওয়া যায়

    return (
        <div className="max-w-7xl mx-auto p-5">
            <h2 className="text-3xl font-bold mb-5">All Toys</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {toysData.map((toys) => (
                    <ToysCard key={toys.toyId} toys={toys}></ToysCard>
                ))}
            </div>
        </div>
    );
};

export default AllToys;
