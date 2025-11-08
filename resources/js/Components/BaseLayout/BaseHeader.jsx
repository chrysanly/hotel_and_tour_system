import { Link, usePage } from '@inertiajs/react'
import UserDropdown from './UserDropdown'


export default function BaseHeader() {
    const { auth } = usePage().props
    const user = auth?.user

    console.log(auth);


    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-gray-800 text-white shadow-md">
            <div className="max-w-7xl mx-auto flex items-center justify-between h-12 px-4">
                {/* Brand / Logo */}
                <Link href={route('homepage')} className="text-lg font-semibold tracking-wide">
                    BrandName
                </Link>

                {/* Right side buttons */}
                <div>
                    {!user ? (
                        <Link
                            href="/login"
                            className="bg-gray-200 text-gray-800 px-4 py-1.5 rounded hover:bg-gray-300 transition"
                        >
                            Login
                        </Link>
                    ) : (

                        user?.isAdmin ? (<Link
                            href="/admin/dashboard"
                            className="bg-blue-600 text-white px-4 py-1.5 rounded hover:bg-blue-700 transition"
                        >
                            Admin Dashboard
                        </Link>) : (
                            /* Add a button for join as a vendor if the user is dont have a plan
                            Add a button for vendor dashboard if the user already have a plan
                             */
                            /* <Link
                                href={route('packages')}
                                className="bg-blue-600 text-white px-4 py-1.5 rounded hover:bg-blue-700 transition"
                            >
                                Join as Vendor
                            </Link> */
                            < UserDropdown user={user} />
                        )

                    )}
                </div>
            </div>
        </header>
    )
}
