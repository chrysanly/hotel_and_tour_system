import BaseAdminLayout from '@/Layouts/BaseAdminLayout';
import { Link, useForm } from '@inertiajs/react';
import React, { useState } from 'react';

export default function Create({ planType }) {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
    })

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('admin.plan-types.store'));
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
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            placeholder="Plan Name"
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