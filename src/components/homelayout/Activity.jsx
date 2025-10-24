import React from 'react';
import { FaTruck, FaFileContract, FaShieldAlt } from 'react-icons/fa';
import { MdOutlineLocalShipping } from 'react-icons/md';

const Activity = () => {
    return (
        <div className="w-full bg-linear-to-b from-[#9ffef9] to-[#b49ef9] py-3 md:py-6">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-gray-700">
                    <div className="flex items-center gap-3 border-3 border-dashed border-amber-500 p-10 rounded-3xl max-xl:p-5">
                        <FaTruck className="w-10 h-10 text-orange-500" />
                        <div>
                            <p className="font-semibold text-base">
                                Free Delivery
                            </p>
                            <p className="text-sm text-gray-500">
                                Order over 3000 Tk*
                            </p>
                        </div>
                    </div>

                    {/* Terms & Conditions */}
                    <div className="flex items-center gap-3 border-3 border-dashed border-amber-500 p-10 rounded-3xl max-xl:p-5">
                        <FaFileContract className="w-10 h-10 text-orange-500" />
                        <div>
                            <p className="font-semibold text-base">
                                Terms & Conditions
                            </p>
                        </div>
                    </div>

                    {/* Privacy Policy */}
                    <div className="flex items-center gap-3 border-3 border-dashed border-amber-500 p-10 rounded-3xl max-xl:p-5">
                        <FaShieldAlt className="w-10 h-10 text-orange-500" />
                        <div>
                            <p className="font-semibold text-base">
                                Privacy Policy
                            </p>
                        </div>
                    </div>

                    {/* Returns Policy */}
                    <div className="flex items-center gap-3 border-3 border-dashed border-amber-500 p-10 rounded-3xl max-xl:p-5">
                        <MdOutlineLocalShipping className="w-10 h-10 text-orange-500" />
                        <div>
                            <p className="font-semibold text-base">
                                Returns Policy
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Activity;
