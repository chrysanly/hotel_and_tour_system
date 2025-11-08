import { Menu } from 'lucide-react'
import React from 'react'
import Dropdown from '../Dropdown'

const VendorHeader = ({ user, pageTitle, setSidebarOpen }) => {
    return (
        <div>
            <header className="flex items-center justify-between bg-gray-800 border-b h-16 px-4 shadow-sm">
                <div className="flex items-center">
                    <button
                        onClick={() => setSidebarOpen(true)}
                        className="sm:hidden text-gray-200 hover:text-gray-400"
                    >
                        <Menu className="h-5 w-5" />
                    </button>
                    {pageTitle && (
                        <div className="ml-4 text-lg font-semibold text-gray-200">
                            {pageTitle}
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
                                {user.fullname}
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
            </header></div>
    )
}

export default VendorHeader