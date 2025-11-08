import { Link, usePage } from '@inertiajs/react'
import React from 'react'
import ApplicationLogo from '../ApplicationLogo'
import NavLink from '../NavLink'
import { LayoutDashboard, SquareChartGantt } from 'lucide-react'

const AdminSidebar = ({ user, sidebarOpen, setSidebarOpen }) => {

    return (
        <div>
            {/* Sidebar */}
            <div
                className={`fixed inset-y-0 left-0 z-30 w-64 transform bg-white border-r border-gray-200 transition-transform duration-200 ease-in-out 
                ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} sm:translate-x-0`}
            >
                <div className="flex items-center justify-between h-16 px-4 border-b">
                    <Link href={route('admin.dashboard')}>
                        <ApplicationLogo className="block h-9 w-auto fill-current text-gray-800" />
                    </Link>
                    <button
                        className="sm:hidden text-gray-500 hover:text-gray-700"
                        onClick={() => setSidebarOpen(false)}
                    >
                        ✕
                    </button>
                </div>

                {/* Sidebar menu */}
                <nav className="mt-6 px-4 space-y-1">
                    <NavLink
                        href={route('admin.dashboard')}
                        active={route().current('admin.dashboard')}
                        className="flex items-center gap-2"
                    >
                        <LayoutDashboard className="h-4 w-4" /> Dashboard
                    </NavLink>
                </nav>
                <nav className="mt-6 px-4 space-y-1">
                    <NavLink
                        href={route('admin.plans')}
                        active={route().current('admin.plans*')}
                        className="flex items-center gap-2"
                    >
                        <SquareChartGantt className="h-4 w-4" /> Plans
                    </NavLink>
                </nav>
                <nav className="mt-6 px-4 space-y-1">
                    <NavLink
                        href={route('admin.vendor-profiles')}
                        active={route().current('admin.vendor-profiles*')}
                        className="flex items-center gap-2"
                    >
                        <SquareChartGantt className="h-4 w-4" /> Vendor Profiles
                    </NavLink>
                </nav>
                {/* <nav className="mt-6 px-4 space-y-1">
                    <NavLink
                        href={route('admin.hotel.index')}
                        active={route().current('admin.hotel.*')}
                        className="flex items-center gap-2"
                    >
                        <Home className="h-4 w-4" /> Hotel
                    </NavLink>
                </nav> */}

                {/* User info */}
                <div className="absolute bottom-0 w-full border-t border-gray-200 p-4">
                    <div className="text-sm font-medium text-gray-800">{user.fullname}</div>
                    <div className="text-xs text-gray-500">{user.email}</div>
                </div>
            </div>
        </div>
    )
}

export default AdminSidebar