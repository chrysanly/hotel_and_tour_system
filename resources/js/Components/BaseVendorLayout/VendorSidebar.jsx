import { Link, usePage } from '@inertiajs/react'
import React from 'react'
import ApplicationLogo from '../ApplicationLogo'
import NavLink from '../NavLink'
import { LayoutDashboard, SquareChartGantt } from 'lucide-react'

const VendorSidebar = ({ user, sidebarOpen, setSidebarOpen }) => {

    return (
        <div>
            {/* Sidebar */}
            <div
                className={`fixed inset-y-0 left-0 z-30 w-64 transform bg-gray-900 border-r border-gray-800 transition-transform duration-200 ease-in-out 
                ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} sm:translate-x-0`}
            >
                <div className="flex items-center justify-between h-16 px-4 border-b border-gray-800">
                    <Link href={route('vendor.dashboard')}>
                        <ApplicationLogo className="block h-9 w-auto fill-current text-gray-200" />
                    </Link>
                    <button
                        className="sm:hidden text-gray-500 hover:text-gray-200"
                        onClick={() => setSidebarOpen(false)}
                    >
                        ✕
                    </button>
                </div>

                {/* Sidebar menu */}
                <nav className="mt-6 px-4 space-y-1">
                    <NavLink
                        href={route('vendor.dashboard')}
                        active={route().current('vendor.dashboard')}
                        className="flex items-center gap-2 text-gray-200"
                    >
                        <LayoutDashboard className="h-4 w-4" /> Dashboard
                    </NavLink>
                </nav>
                <nav className="mt-6 px-4 space-y-1">
                    <NavLink
                        href={route('vendor.register-profile')}
                        active={route().current('vendor.register-profile')}
                        className="flex items-center gap-2 text-gray-200"
                    >
                        <LayoutDashboard className="h-4 w-4" /> Profile
                    </NavLink>
                </nav>

                {/* User info */}
                <div className="absolute bottom-0 w-full border-t border-gray-800 p-4">
                    <div className="text-sm font-medium text-gray-200">{user.fullname}</div>
                    <div className="text-xs text-gray-400">{user.email}</div>
                </div>
            </div>
        </div>
    )
}

export default VendorSidebar