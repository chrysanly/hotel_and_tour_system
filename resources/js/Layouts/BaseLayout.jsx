import React from 'react'
import Header from '../Components/BaseLayout/BaseHeader'

const BaseLayout = ({ children }) => {
    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            <Header />
            <main className="pt-12">{children}</main>
        </div>
    )
}

export default BaseLayout
