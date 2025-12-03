import React, { useState, useMemo } from 'react';
import { useLoaderData } from 'react-router-dom';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import ToysCard from '../components/ToysCard';

const AllItems = () => {
    const allToys = useLoaderData();

    // Always safe data
    const safeToys = useMemo(() => {
        return Array.isArray(allToys) ? allToys : [];
    }, [allToys]);

    const [searchText, setSearchText] = useState('');
    const [filterOptions, setFilterOptions] = useState({
        sortOrder: 'asc',
        price: 'all',
        category: 'all',
        rating: 'all',
    });

    // All categories from data
    const categories = [
        ...new Set(safeToys.map((toy) => toy.category || 'Others')),
    ];

    /** ------------------------------
     * 🟣 useMemo – runs safely BEFORE any return
     ------------------------------- */
    const filteredToys = useMemo(() => {
        let toys = [...safeToys];

        // Search filter
        if (searchText.trim() !== '') {
            toys = toys.filter((toy) =>
                toy.toyName.toLowerCase().includes(searchText.toLowerCase())
            );
        }

        // Price filter
        if (filterOptions.price !== 'all') {
            toys = toys.filter((toy) => {
                if (filterOptions.price === 'low') return toy.price < 50;
                if (filterOptions.price === 'medium')
                    return toy.price >= 50 && toy.price < 150;
                if (filterOptions.price === 'high') return toy.price >= 150;
                return true;
            });
        }

        // Category filter
        if (filterOptions.category !== 'all') {
            toys = toys.filter(
                (toy) => (toy.category || 'Others') === filterOptions.category
            );
        }

        // Rating filter
        if (filterOptions.rating !== 'all') {
            toys = toys.filter(
                (toy) => toy.rating >= Number(filterOptions.rating)
            );
        }

        // Sorting
        toys.sort((a, b) =>
            filterOptions.sortOrder === 'asc'
                ? a.price - b.price
                : b.price - a.price
        );

        return toys;
    }, [safeToys, searchText, filterOptions]);

    /** ------------------------------
     * ❗ These conditional returns are SAFE now
     ------------------------------- */
    if (!Array.isArray(allToys)) {
        return (
            <div className="text-center text-xl font-bold mt-10">
                Failed to load toys data...
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto my-20 px-4">
            <h2 className="text-4xl font-bold mb-6 text-center text-purple-600">
                All Toys
            </h2>

            {/* -------- Filter Panel -------- */}
            <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-10 flex-wrap">
                {/* Search */}
                <input
                    type="text"
                    placeholder="Search toys..."
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    className="input input-bordered w-full md:max-w-xs border-purple-400"
                />

                {/* Dropdown */}
                <select
                    onChange={(e) => {
                        const [sortOrder, price, category, rating] =
                            e.target.value.split('|');

                        setFilterOptions({
                            sortOrder,
                            price,
                            category,
                            rating,
                        });
                    }}
                    className="select select-bordered border-purple-400 md:max-w-sm w-full">
                    <option value="asc|all|all|all">
                        Sort: Low → High | All Prices | All Categories | All
                        Ratings
                    </option>

                    <option value="desc|all|all|all">
                        Sort: High → Low | All Prices | All Categories | All
                        Ratings
                    </option>

                    <option value="asc|low|all|all">Price: Under $50</option>
                    <option value="asc|medium|all|all">
                        Price: $50 - $149
                    </option>
                    <option value="asc|high|all|all">Price: $150+</option>

                    {categories.map((cat) => (
                        <option key={cat} value={`asc|all|${cat}|all`}>
                            {cat} Category
                        </option>
                    ))}

                    <option value="asc|all|all|4">Rating 4★ & above</option>
                    <option value="asc|all|all|3">Rating 3★ & above</option>
                </select>
            </div>

            {/* -------- Toys List -------- */}
            <motion.div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                <AnimatePresence>
                    {filteredToys.length > 0 ? (
                        filteredToys.map((toy) => (
                            <motion.div
                                key={toy.toyId}
                                layout
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.3 }}>
                                <ToysCard toys={toy} />
                            </motion.div>
                        ))
                    ) : (
                        <motion.div
                            className="text-center text-lg font-semibold col-span-4"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}>
                            ❌ No toys found!
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </div>
    );
};

export default AllItems;
