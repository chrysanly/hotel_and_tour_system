import { Link } from '@inertiajs/react';
import { LayoutDashboard, LogOut, User, UsersRound } from 'lucide-react';
import React, { useState, useRef, useEffect } from 'react';

const UserDropdown = ({ user }) => {
    const [open, setOpen] = useState(false);
    const dropdownRef = useRef(null);


    // Close dropdown if clicked outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className="relative inline-block text-left" ref={dropdownRef}>
            {/* Dropdown Toggle */}
            <button
                onClick={() => setOpen(!open)}
                className="inline-flex justify-center items-center w-full rounded-lg border border-gray-300 shadow-sm px-4 py-2 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none transition"
            >
                <div className="flex gap-1 items-center">
                    <User className='h-5 w-5' />
                    {user.fullname}
                </div>
                <svg
                    className={`-mr-1 ml-2 h-5 w-5 transition-transform ${open ? 'rotate-180' : 'rotate-0'}`}
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                >
                    <path
                        fillRule="evenodd"
                        d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.08 1.04l-4.25 4.25a.75.75 0 01-1.08 0L5.21 8.27a.75.75 0 01.02-1.06z"
                        clipRule="evenodd"
                    />
                </svg>
            </button>

            {/* Dropdown Menu */}
            {open && (
                <div className="origin-top-right absolute right-0 mt-2 w-56 rounded-lg shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none z-50 transition-all duration-200">
                    <div className="py-1">
                        {user?.vendor_plan ? (
                            <Link href={route('vendor.dashboard')}
                                className="block w-full text-left px-4 py-2 text-sm font-medium text-indigo-700 bg-indigo-100 hover:bg-indigo-200 rounded-t-lg transition"
                            >
                                <div className="flex gap-1 items-center">
                                    <LayoutDashboard className='h-4' /> Vendor Dashboard
                                </div>
                            </Link>
                        ) : (
                            <Link href={route('packages')}
                                className="block w-full text-left px-4 py-2 text-sm font-medium text-indigo-700 bg-indigo-100 hover:bg-indigo-200 rounded-t-lg transition"
                            >
                                <div className="flex gap-1 items-center">
                                    <UsersRound className='h-4' /> Join as Vendor
                                </div>
                            </Link>
                        )}

                        <div className="border-t border-gray-200"></div>
                        {/* 
                        Todo: when needed
                        <button
                            className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition"
                        >
                            FAQ
                        </button> */}
                        <Link
                            href={route('logout')}
                            method="post"
                            as="button"
                            className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition rounded-b-lg"
                        >
                            <div className="flex gap-1 items-center">
                                <LogOut className='h-4' />
                                Logout
                            </div>
                        </Link>
                    </div>
                </div>
            )}
        </div>
    );
};

export default UserDropdown;
