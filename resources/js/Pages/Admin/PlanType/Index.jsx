import BaseAdminLayout from '@/Layouts/BaseAdminLayout';
import { Link } from '@inertiajs/react';
import React, { useState } from 'react';

export default function PlanType() {
    const [formData, setFormData] = useState({
        plan_type: '',
        name: '',
        price: '',
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Example: post to Laravel route
        route.post(route('admin.plans.store'), formData);
    };

    return (
        <BaseAdminLayout>
            <div className="max-w-md mx-auto mt-10 bg-white p-6 rounded-lg shadow-md">
                <div className='flex justify-between'>
                    <h2 className="text-2xl font-bold mb-6 text-gray-800">Create Plan</h2>
                    <button
                        type="button"
                        className="h-[38px] px-3 bg-emerald-600 text-white rounded hover:bg-emerald-700 transition flex items-center justify-center gap-1"
                        onClick={() => console.log('Open add type modal')}
                    >
                        <span className="text-md font-bold">+</span> Add Type
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">

                    {/* Name */}
                    <div>
                        <label
                            htmlFor="name"
                            className="block text-sm font-medium text-gray-700 mb-1"
                        >
                            Name
                        </label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Plan Name"
                            className="mt-1 block w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            required
                        />
                    </div>

                    {/* Price */}
                    <div>
                        <label
                            htmlFor="price"
                            className="block text-sm font-medium text-gray-700 mb-1"
                        >
                            Price
                        </label>
                        <input
                            type="number"
                            id="price"
                            name="price"
                            value={formData.price}
                            onChange={handleChange}
                            placeholder="0.00"
                            className="mt-1 block w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            required
                        />
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="w-full bg-indigo-600 text-white py-2 px-4 rounded hover:bg-indigo-700 transition font-semibold"
                    >
                        Create Plan
                    </button>
                    <Link href={route('admin.plans')}
                        className="block w-full text-center bg-gray-600 text-white py-2 px-4 rounded hover:bg-gray-700 transition font-semibold"
                    >
                        Go Back
                    </Link>
                </form>
            </div>
        </BaseAdminLayout>
    );
};