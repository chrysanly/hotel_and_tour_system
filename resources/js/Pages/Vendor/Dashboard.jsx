import BaseVendorLayout from '@/Layouts/BaseVendorLayout';
import { Head, usePage } from '@inertiajs/react'
import { Trash2, Edit, Plus } from 'lucide-react';
import React, { useState } from 'react'

const Dashboard = () => {
    return (
        <BaseVendorLayout>
            <div className="p-4">
                Vendor Dashboard
            </div>
        </BaseVendorLayout>
    )
}

export default Dashboard