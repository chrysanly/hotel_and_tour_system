import ApplicationLogo from '@/Components/ApplicationLogo';
import Dropdown from '@/Components/Dropdown';
import NavLink from '@/Components/NavLink';
import ResponsiveNavLink from '@/Components/ResponsiveNavLink';
import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { Home, User, Settings, LogOut, Menu } from 'lucide-react'; // Optional icons

export default function AuthenticatedLayout({ header, children }) {
    const user = usePage().props.auth.user;
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen flex bg-gray-100/50">
            {/* Sidebar */}
            <div
                className={`fixed inset-y-0 left-0 z-30 w-64 transform bg-white border-r border-gray-200 transition-transform duration-200 ease-in-out 
                ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} sm:translate-x-0`}
            >
                <div className="flex items-center justify-between h-16 px-4 border-b">
                    <Link href="/">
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
                {/* <nav className="mt-6 px-4 space-y-1">
                    <NavLink
                        href={route('dashboard')}
                        active={route().current('dashboard')}
                        className="flex items-center gap-2"
                    >
                        <Home className="h-4 w-4" /> Dashboard
                    </NavLink>
                </nav> */}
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
                    <div className="text-sm font-medium text-gray-800">{user.name}</div>
                    <div className="text-xs text-gray-500">{user.email}</div>
                </div>
            </div>

            {/* Main content */}
            <div className="flex-1 flex flex-col sm:ml-64">
                {/* Top bar */}
                <header className="flex items-center justify-between bg-white border-b h-16 px-4 shadow-sm">
                    <div className="flex items-center">
                        <button
                            onClick={() => setSidebarOpen(true)}
                            className="sm:hidden text-gray-600 hover:text-gray-800"
                        >
                            <Menu className="h-5 w-5" />
                        </button>
                        {header && (
                            <div className="ml-4 text-lg font-semibold text-gray-700">
                                {header}
                            </div>
                        )}
                    </div>

                    <div className="hidden sm:flex items-center">
                        <Dropdown>
                            <Dropdown.Trigger>
                                <button
                                    type="button"
                                    className="inline-flex items-center rounded-md border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50"
                                >
                                    {user.name}
                                    <svg
                                        className="ml-2 h-4 w-4"
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 20 20"
                                        fill="currentColor"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            d="M5.23 7.21a.75.75 0 011.06.02L10 11.06l3.71-3.83a.75.75 0 011.08 1.04l-4.25 4.39a.75.75 0 01-1.08 0L5.21 8.27a.75.75 0 01.02-1.06z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                </button>
                            </Dropdown.Trigger>

                            <Dropdown.Content align="right">
                                <Dropdown.Link href={route('profile.edit')}>
                                    Profile
                                </Dropdown.Link>
                                <Dropdown.Link
                                    href={route('logout')}
                                    method="post"
                                    as="button"
                                >
                                    Log Out
                                </Dropdown.Link>
                            </Dropdown.Content>
                        </Dropdown>
                    </div>
                </header>

                {/* Page content */}
                <main className="flex-1 p-2 shadow-lg">{children}</main>
            </div>
        </div>
    );
}
