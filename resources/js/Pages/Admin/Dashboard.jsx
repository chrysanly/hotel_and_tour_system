import BaseAdminLayout from '@/Layouts/BaseAdminLayout'
import { Head, usePage } from '@inertiajs/react'
import { Trash2, Edit, Plus } from 'lucide-react';
import React, { useState } from 'react'

const Dashboard = () => {

    const testData = [
        { id: 1, name: 'Basic Plan', users: 5, storage: '5GB', support: 'Email' },
        { id: 2, name: 'Pro Plan', users: 20, storage: '20GB', support: 'Priority Email' },
        { id: 3, name: 'Enterprise', users: 50, storage: '100GB', support: '24/7 Support' },
        { id: 4, name: 'Tourism Plan', users: 10, storage: '10GB', support: 'Email + Chat' },
        { id: 5, name: 'Custom Plan', users: 100, storage: '500GB', support: 'Dedicated Manager' },
        // add more if needed
    ];

    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);
    const perPage = 3;

    // Filtered data
    const filteredData = testData.filter(plan =>
        plan.name.toLowerCase().includes(search.toLowerCase())
    );

    // Pagination
    const paginatedData = filteredData.slice((page - 1) * perPage, page * perPage);
    const totalPages = Math.ceil(filteredData.length / perPage);

    const { pageTitle } = usePage().props;
    return (
        <BaseAdminLayout>
            <div className="p-4">
                <h1>{pageTitle}</h1>
            </div>
        </BaseAdminLayout>
    )
}

export default Dashboard