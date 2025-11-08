import BaseAdminLayout from '@/Layouts/BaseAdminLayout'
import { Head, Link, usePage } from '@inertiajs/react'
import { Trash2, Edit, Plus, PlusCircle } from 'lucide-react';
import React, { useState } from 'react'

const Plan = ({ plans }) => {

    console.log(plans);

    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);
    const perPage = plans.per_page;
    // Filtered data
    const filteredData = plans?.data.filter(plan =>
        plan.name.toLowerCase().includes(search.toLowerCase())
    );

    // Pagination
    const paginatedData = filteredData.slice((page - 1) * perPage, page * perPage);
    const totalPages = Math.ceil(filteredData.length / perPage);
    return (
        <BaseAdminLayout>
            <div className="p-4">
                <div className="bg-white shadow rounded-lg p-6">
                    {/* Header */}
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-2">
                        <h2 className="text-xl font-semibold">Plans</h2>
                        <div className="flex gap-2">
                            <input
                                type="text"
                                placeholder="Search plans..."
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                className="border border-gray-300 rounded px-3 py-1 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />
                            <Link href={route('admin.plans.create')} className="flex items-center gap-1 bg-indigo-600 text-white px-4 py-1.5 rounded hover:bg-indigo-700 transition">
                                <Plus size={16} /> Create Plan
                            </Link>
                            <Link href={route('admin.plan-types.create')} className="flex items-center gap-1 bg-emerald-600 text-white px-4 py-1.5 rounded hover:bg-emerald-700 transition">
                                <Plus size={16} /> Create Plan Type
                            </Link>
                        </div>
                    </div>

                    {/* Table */}
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">#</th>
                                    <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Plan Name</th>
                                    <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Features</th>
                                    <th className="px-4 py-2 text-center text-sm font-medium text-gray-700">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {paginatedData.length === 0 ? (
                                    <tr>
                                        <td colSpan={6} className="px-4 py-2 text-center text-gray-500">
                                            No plans found.
                                        </td>
                                    </tr>
                                ) : (
                                    paginatedData.map((plan, idx) => (
                                        <tr key={plan.id}>
                                            <td className="px-4 py-2">{plan.id}</td>
                                            <td className="px-4 py-2">{plan.name}</td>
                                            <td className="px-4 py-2">
                                                <ul>
                                                    {plan?.features?.map((item) => (
                                                        <li key={item.id}>{item.feature}</li>
                                                    ))}
                                                </ul>

                                            </td>
                                            <td className="px-4 py-2 flex justify-center gap-2">
                                                <Link href={route('admin.plan-features', plan)} className="text-violet-600 hover:text-violet-800">
                                                    <div className="flex items-center gap-1">
                                                        <PlusCircle size={14} /> <span className='text-sm'>Features</span>
                                                    </div>
                                                </Link>
                                                <button className="text-blue-600 hover:text-blue-800">
                                                    <Edit size={16} />
                                                </button>
                                                <button className="text-red-600 hover:text-red-800">
                                                    <Trash2 size={16} />
                                                </button>

                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    <div className="flex justify-end mt-4 gap-2">
                        <button
                            disabled={page === 1}
                            onClick={() => setPage(page - 1)}
                            className="px-3 py-1 border rounded disabled:opacity-50"
                        >
                            Previous
                        </button>
                        {[...Array(totalPages)].map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setPage(i + 1)}
                                className={`px-3 py-1 border rounded ${page === i + 1 ? 'bg-indigo-600 text-white' : ''}`}
                            >
                                {i + 1}
                            </button>
                        ))}
                        <button
                            disabled={page === totalPages || totalPages === 0}
                            onClick={() => setPage(page + 1)}
                            className="px-3 py-1 border rounded disabled:opacity-50"
                        >
                            Next
                        </button>
                    </div>
                </div>
            </div>

        </BaseAdminLayout>
    )
}

export default Plan