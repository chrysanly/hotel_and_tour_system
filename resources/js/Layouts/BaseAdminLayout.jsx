import ApplicationLogo from '@/Components/ApplicationLogo';
import Dropdown from '@/Components/Dropdown';
import NavLink from '@/Components/NavLink';
import ResponsiveNavLink from '@/Components/ResponsiveNavLink';
import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { Home, User, Settings, LogOut, Menu } from 'lucide-react'; // Optional icons
import AdminSidebar from '@/Components/BaseAdminLayout/AdminSidebar';
import AdminHeader from '@/Components/BaseAdminLayout/AdminHeader';

export default function BaseAdminLayout({ header, children }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const user = usePage().props.auth.user;
    const pageTitle = usePage()?.props?.pageTitle;
    return (
        <div className="min-h-screen flex bg-gray-100/50">

            <AdminSidebar setSidebarOpen={setSidebarOpen} sidebarOpen={sidebarOpen} user={user} />
            {/* Main content */}
            <div className="flex-1 flex flex-col sm:ml-64">
                {/* Top bar */}
                <AdminHeader setSidebarOpen={setSidebarOpen} pageTitle={pageTitle} user={user} />

                {/* Page content */}
                <main className="flex-1 p-2 shadow-lg">{children}</main>
            </div>
        </div>
    );
}
