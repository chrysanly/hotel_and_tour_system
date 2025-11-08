import React, { useState } from 'react';
import BaseLayout from '../Layouts/BaseLayout';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { ChevronsRight } from 'lucide-react';
import Modal from '@/Components/Modal';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import SecondaryButton from '@/Components/SecondaryButton';
import PrimaryButton from '@/Components/PrimaryButton';
import { useForm } from '@inertiajs/react';
import InputError from '@/Components/InputError';
import DangerButton from '@/Components/DangerButton';
import SuccessButton from '@/Components/SuccessButton';

const Packages = ({ packages }) => {

    const { data, setData, post, errors, processing, clearErrors, reset } = useForm();
    const [modal, setModal] = useState(false);
    const [selectedPlan, setSelectedPlan] = useState(null);

    const selectPackage = (pkg) => {
        setSelectedPlan(pkg);
        setModal(true);
        setData('plan_id', pkg?.id);
    }

    const closeModal = () => {
        setModal(false);

        clearErrors();
        reset();
    };

    const confirmBooking = (e) => {
        e.preventDefault();
        post(route('packages.store'));
    }
    return (
        <BaseLayout>
            <section className="py-16 bg-gray-50 min-h-screen">
                <div className="max-w-6xl mx-auto px-6">
                    <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
                        Popular Packages
                    </h2>

                    <Swiper
                        modules={[Navigation, Pagination, Autoplay]}
                        spaceBetween={30}
                        slidesPerView={1}
                        navigation
                        autoplay={{ delay: 3500 }}
                        breakpoints={{
                            640: { slidesPerView: 1 },
                            768: { slidesPerView: 2 },
                            1024: { slidesPerView: 3 },
                        }}
                        className="pb-12"
                    >
                        {packages.map((pkg) => (
                            <SwiperSlide key={pkg.id}>
                                <div className="bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden flex flex-col h-[480px]">
                                    {/* 👆 Fixed card height */}
                                    <img
                                        src="https://plus.unsplash.com/premium_vector-1744201400607-99dddccd0180?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=580"
                                        alt={pkg.name}
                                        className="w-full h-48 object-cover"
                                    />
                                    <div className="p-6 flex flex-col flex-grow">
                                        <h3 className="text-2xl font-semibold text-gray-800 mb-2 text-center">
                                            {pkg.name}
                                        </h3>
                                        <p className="text-indigo-600 font-bold text-lg text-center mb-4">
                                            ${pkg.price}
                                        </p>

                                        <ul className="text-gray-600 space-y-2 text-sm min-h-[120px] max-h-[120px] overflow-visible">
                                            {/* 👆 Fixed height for the list */}
                                            {pkg?.features?.slice(0, 4).map((item) => (
                                                <li key={item.id} className="flex items-start">
                                                    <span className="text-indigo-500 mr-2">•</span>
                                                    {item.feature}
                                                </li>
                                            ))}
                                            {pkg?.features?.length > 4 && (
                                                <li className="text-gray-400 italic text-center">show more</li>
                                            )}
                                        </ul>


                                    </div>
                                    <div className="mt-auto text-center">
                                        <button onClick={() => selectPackage(pkg)} className="w-full bg-indigo-600 text-white px-5 py-2 rounded-lg rounded-t-none hover:bg-indigo-700 transition">
                                            <div className="flex items-center justify-center">
                                                Book Now
                                                <ChevronsRight className='h-6' />
                                            </div>
                                        </button>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}


                    </Swiper>
                </div>
            </section>
            <Modal show={modal} onClose={closeModal} className="shadow-lg" maxWidth='lg'>
                <form onSubmit={confirmBooking} className="p-6">
                    <div className='text-center'>
                        Are you sure you want to proceed with this package?
                    </div>

                    <div className="mt-10 flex justify-end">
                        <DangerButton onClick={closeModal}>
                            Cancel
                        </DangerButton>

                        <SuccessButton className="ms-3" disabled={processing}>
                            Proceed
                        </SuccessButton>
                    </div>
                </form>
            </Modal>
        </BaseLayout>


    );
};

export default Packages;
