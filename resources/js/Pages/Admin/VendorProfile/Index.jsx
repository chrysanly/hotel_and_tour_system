import DangerButton from '@/Components/DangerButton';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import BaseAdminLayout from '@/Layouts/BaseAdminLayout'
import { Head, Link, usePage } from '@inertiajs/react'
import { Trash2, Edit, Plus, PlusCircle } from 'lucide-react';
import React, { useState } from 'react'

const VendorProfile = ({ vendorProfiles }) => {
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);
    const perPage = vendorProfiles.per_page;

    // Filtered data
    const filteredData = vendorProfiles?.data.filter(vendorProfile =>
        vendorProfile.company.toLowerCase().includes(search.toLowerCase())
    );

    // Pagination
    const paginatedData = filteredData.slice((page - 1) * perPage, page * perPage);
    const totalPages = Math.ceil(filteredData.length / perPage);
    return (
        <BaseAdminLayout>
            <div className="p-4">
                <div className="bg-white shadow rounded-lg p-6">
                    {/* Header */}
                    <h2 className="text-xl font-semibold">Vendor Profile Lists</h2>
                    <div className="flex flex-col md:flex-row justify-between md:justify-end items-start md:items-end my-4 gap-2">
                        <TextInput type="search"
                            placeholder="Search plans..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            className="w-2/4" />
                    </div>

                    {/* Table */}
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">#</th>
                                    <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Name</th>
                                    <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Email</th>
                                    <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Created At</th>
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
                                    paginatedData.map((vendorProfile, idx) => (
                                        <tr key={vendorProfile.id}>
                                            <td className="px-4 py-2">{vendorProfile.id}</td>
                                            <td className="px-4 py-2">{vendorProfile.company}</td>
                                            <td className="px-4 py-2">{vendorProfile.company_email}</td>
                                            <td className="px-4 py-2">{vendorProfile.created_at}</td>
                                            <td className="px-4 py-2 flex justify-center gap-2">

                                                <PrimaryButton disabled={true}>
                                                    <Edit size={16} />
                                                </PrimaryButton>
                                                <DangerButton disabled={true}>
                                                    <Trash2 size={16} />
                                                </DangerButton>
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

export default VendorProfile