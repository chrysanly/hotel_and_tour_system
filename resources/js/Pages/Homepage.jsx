import React from 'react'
import BaseLayout from '../Layouts/BaseLayout'

const HomePage = () => {
    return (
        <BaseLayout>
            {/* Hero Section */}
            <section className="relative h-[400px] bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center text-white">
                <div className="text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-3">Discover Your Next Adventure</h1>
                    <p className="text-lg opacity-90">Explore hotels and tours that fit your perfect getaway.</p>
                    <button className="mt-6 bg-white text-indigo-700 px-6 py-2 rounded-lg font-medium shadow hover:bg-gray-100 transition">
                        Get Started
                    </button>
                </div>
            </section>

            {/* Hotel Slider Section */}
            <section className="mt-10 px-4 md:px-8">
                <h2 className="text-2xl font-semibold mb-4">Popular Hotels</h2>
                <div className="flex space-x-4 overflow-x-auto pb-4 scrollbar-hide">
                    {[1, 2, 3, 4, 5].map((item) => (
                        <div
                            key={item}
                            className="min-w-[250px] bg-white shadow rounded-lg overflow-hidden hover:scale-105 transition-transform"
                        >
                            <div className="h-40 bg-gray-300 flex items-center justify-center text-gray-600">
                                Hotel Image {item}
                            </div>
                            <div className="p-3">
                                <h3 className="font-semibold text-gray-800">Hotel Name {item}</h3>
                                <p className="text-sm text-gray-500">City, Country</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Tour Slider Section */}
            <section className="mt-10 px-4 md:px-8 mb-10">
                <h2 className="text-2xl font-semibold mb-4">Top Tours</h2>
                <div className="flex space-x-4 overflow-x-auto pb-4 scrollbar-hide">
                    {[1, 2, 3, 4, 5].map((item) => (
                        <div
                            key={item}
                            className="min-w-[250px] bg-white shadow rounded-lg overflow-hidden hover:scale-105 transition-transform"
                        >
                            <div className="h-40 bg-gray-300 flex items-center justify-center text-gray-600">
                                Tour Image {item}
                            </div>
                            <div className="p-3">
                                <h3 className="font-semibold text-gray-800">Tour Name {item}</h3>
                                <p className="text-sm text-gray-500">Experience something new</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </BaseLayout>
    )
}

export default HomePage
