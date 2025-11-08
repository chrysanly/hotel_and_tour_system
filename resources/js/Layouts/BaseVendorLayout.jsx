import { Link, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import VendorSidebar from '@/Components/BaseVendorLayout/VendorSidebar';
import VendorHeader from '@/Components/BaseVendorLayout/VendorHeader';
import withReactContent from 'sweetalert2-react-content';
import Swal from 'sweetalert2';

export default function BaseVendorLayout({ header, children }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const props = usePage()?.props;
    const user = props?.auth?.user;
    const pageTitle = props?.pageTitle;
    const flash = props?.flash;
    const MySwal = withReactContent(Swal)

    useEffect(() => {
        if (flash.warning) {
            MySwal.fire({
                position: "top-end",
                icon: "warning",
                title: flash.warning,
                showConfirmButton: false,
                timer: 1500,
                toast: true
            })
        }
        if (flash.success) {
            MySwal.fire({
                position: "top-end",
                icon: "success",
                title: flash.success,
                showConfirmButton: false,
                timer: 1500,
                toast: true
            })
        }
        if (flash.danger) {
            MySwal.fire({
                position: "top-end",
                icon: "error",
                title: flash.danger,
                showConfirmButton: false,
                timer: 1500,
                toast: true
            })
        }

    }, [])
    return (
        <div className="min-h-screen flex bg-gray-50/50">

            <VendorSidebar setSidebarOpen={setSidebarOpen} sidebarOpen={sidebarOpen} user={user} />
            {/* Main content */}
            <div className="flex-1 flex flex-col sm:ml-64">
                {/* Top bar */}
                <VendorHeader setSidebarOpen={setSidebarOpen} pageTitle={pageTitle} user={user} />

                {/* Page content */}
                <main className="flex-1 p-2 shadow-lg bg-gray-100">{children}</main>
            </div>
        </div>
    );
}
