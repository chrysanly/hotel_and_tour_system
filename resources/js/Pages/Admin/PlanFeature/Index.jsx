import DangerButton from '@/Components/DangerButton';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import Modal from '@/Components/Modal';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';
import TextInput from '@/Components/TextInput';
import BaseAdminLayout from '@/Layouts/BaseAdminLayout'
import { Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Edit, Plus, Trash2 } from 'lucide-react';
import React, { useState } from 'react'

const PlanFeature = ({ plan, planFeatures }) => {


    const {
        data,
        setData,
        processing,
        reset,
        errors,
        clearErrors,
        post,
    } = useForm({
        feature: '',
    });

    const [modal, setModal] = useState(false);


    const openModal = () => {
        setModal(true);
    };

    const closeModal = () => {
        setModal(false);

        clearErrors();
        reset();
    };

    const addFeature = (e) => {
        e.preventDefault();
        post(route('admin.plan-features.store', plan));
        closeModal();
    }

    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);
    const perPage = planFeatures.per_page;
    // Filtered data
    const filteredData = planFeatures?.data.filter(item =>
        item.feature.toLowerCase().includes(search.toLowerCase())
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
                        <h2 className="text-xl font-semibold flex items-center gap-2">
                            <Link href={route('admin.plans')}><ArrowLeft /></Link>
                            {plan.name}</h2>

                    </div>

                    <div className="flex justify-between mb-2">
                        <input
                            type="search"
                            placeholder="Search Plan Features..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            className="border w-2/4 border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                        <PrimaryButton type='button' onClick={openModal} >
                            <Plus size={16} /> Add Feature
                        </PrimaryButton>
                    </div>

                    {/* Table */}
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">#</th>
                                    <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Feature</th>
                                    <th className="px-4 py-2 text-center text-sm font-medium text-gray-700">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {paginatedData.length === 0 ? (
                                    <tr>
                                        <td colSpan={6} className="px-4 py-2 text-center text-gray-500">
                                            No planFeatures found.
                                        </td>
                                    </tr>
                                ) : (
                                    paginatedData.map((feature, idx) => (
                                        <tr key={feature.id}>
                                            <td className="px-4 py-2">{feature.id}</td>
                                            <td className="px-4 py-2">{feature.feature}</td>

                                            <td className="px-4 py-2 flex justify-center gap-2">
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


            <Modal show={modal} onClose={closeModal} maxWidth='md'>
                <form onSubmit={addFeature} className="p-6">
                    <div>
                        <InputLabel
                            htmlFor="feature"
                            value="Feature"
                            className="sr-only"
                        />

                        <TextInput
                            id="feature"
                            type="text"
                            name="feature"
                            value={data.feature}
                            onChange={(e) =>
                                setData('feature', e.target.value)
                            }
                            className="mt-1 w-full"
                            isFocused
                            placeholder="Feature"
                        />

                        <InputError
                            message={errors.feature}
                            className="mt-2"
                        />
                    </div>

                    <div className="mt-6 flex justify-end">
                        <SecondaryButton onClick={closeModal}>
                            Cancel
                        </SecondaryButton>

                        <PrimaryButton className="ms-3" disabled={processing}>
                            Add Feature
                        </PrimaryButton>
                    </div>
                </form>
            </Modal>
        </BaseAdminLayout>
    )
}

export default PlanFeature