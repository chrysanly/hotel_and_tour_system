import FormInput from '@/Components/FormInput';
import FormInputFile from '@/Components/FormInputFile';
import PrimaryButton from '@/Components/PrimaryButton';
import BaseVendorLayout from '@/Layouts/BaseVendorLayout';
import { useForm, usePage } from '@inertiajs/react';
import React, { useState } from 'react';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import { Pencil, XCircle } from 'lucide-react';

const RegisterProfile = ({ vendorProfile }) => {
    const { user } = usePage()?.props?.auth;

    const isExisting = !!vendorProfile;

    const [isEditing, setIsEditing] = useState(!isExisting); // true if new, false if profile exists

    const { data, setData, errors, post, processing, reset } = useForm({
        company: vendorProfile?.company || '',
        company_email: vendorProfile?.company_email || '',
        address: vendorProfile?.address || '',
        website: vendorProfile?.website || '',
        telephone_number: vendorProfile?.telephone_number || '',
        mobile_number: vendorProfile?.mobile_number || '',
        country: vendorProfile?.country || '',
        city: vendorProfile?.city || '',
        street: vendorProfile?.street || '',
        lot: vendorProfile?.lot || '',
        cover_photo: null,
    });

    const MySwal = withReactContent(Swal);

    const submitProfile = (e) => {
        e.preventDefault();

        const routeName = 'vendor.register-profile.store';

        post(route(routeName), {
            preserveScroll: true,
            onError: (err) => {
                if (err.error) {
                    MySwal.fire({
                        position: "top-end",
                        icon: "error",
                        title: err.error,
                        showConfirmButton: false,
                        timer: 3500,
                        toast: true,
                        width: '25rem',
                        heightAuto: true
                    });
                }
            },
            onSuccess: () => {
                MySwal.fire({
                    position: "top-end",
                    icon: "success",
                    title: isExisting ? 'Profile updated successfully!' : 'Profile created successfully!',
                    showConfirmButton: false,
                    timer: 1500,
                    toast: true
                });
                setIsEditing(false);
            },
        });
    };

    const cancelEdit = () => {
        // Reset to existing values
        setIsEditing(false);
        reset({
            company: vendorProfile?.company || '',
            company_email: vendorProfile?.company_email || '',
            address: vendorProfile?.address || '',
            website: vendorProfile?.website || '',
            telephone_number: vendorProfile?.telephone_number || '',
            mobile_number: vendorProfile?.mobile_number || '',
            country: vendorProfile?.country || '',
            city: vendorProfile?.city || '',
            street: vendorProfile?.street || '',
            lot: vendorProfile?.lot || '',
            cover_photo: null,
        });
    };

    return (
        <BaseVendorLayout>
            <div className="p-4">
                <form
                    onSubmit={submitProfile}
                    className="bg-white p-4 w-full rounded-lg shadow mb-2 grid grid-flow-row grid-cols-12 gap-4"
                >
                    {/* ACTION BUTTONS (Top Right) */}
                    {isExisting && (
                        <div className="col-span-12 flex justify-end mb-2 gap-2">
                            {!isEditing ? (
                                <button
                                    type="button"
                                    onClick={() => setIsEditing(true)}
                                    className="flex items-center gap-1 text-blue-600 hover:text-blue-800 font-semibold"
                                >
                                    <Pencil size={18} /> Edit
                                </button>
                            ) : (
                                <button
                                    type="button"
                                    onClick={cancelEdit}
                                    className="flex items-center gap-1 text-red-600 hover:text-red-800 font-semibold"
                                >
                                    <XCircle size={18} /> Cancel
                                </button>
                            )}
                        </div>
                    )}

                    {/* FORM INPUTS */}
                    <div className="col-span-12">
                        <FormInput
                            data={data.company}
                            setData={setData}
                            id="company"
                            errors={errors}
                            placeholder="Company Name"
                            disabled={!isEditing}
                        />
                    </div>

                    <div className="col-span-12">
                        <FormInput
                            data={data.company_email}
                            setData={setData}
                            id="company_email"
                            errors={errors}
                            placeholder="Company Email"
                            disabled={!isEditing}
                        />
                    </div>

                    <div className="col-span-12">
                        <FormInput
                            data={data.address}
                            setData={setData}
                            id="address"
                            errors={errors}
                            placeholder="Company Address"
                            disabled={!isEditing}
                        />
                    </div>

                    <div className="col-span-12">
                        <FormInput
                            data={data.website}
                            setData={setData}
                            id="website"
                            errors={errors}
                            placeholder="Website"
                            disabled={!isEditing}
                        />
                    </div>

                    <div className="col-span-6">
                        <FormInput
                            data={data.telephone_number}
                            setData={setData}
                            id="telephone_number"
                            errors={errors}
                            placeholder="Telephone Number"
                            disabled={!isEditing}
                        />
                    </div>

                    <div className="col-span-6">
                        <FormInput
                            data={data.mobile_number}
                            setData={setData}
                            id="mobile_number"
                            errors={errors}
                            placeholder="Mobile Number"
                            disabled={!isEditing}
                        />
                    </div>

                    <div className="col-span-3">
                        <FormInput
                            data={data.country}
                            setData={setData}
                            id="country"
                            errors={errors}
                            placeholder="Country"
                            disabled={!isEditing}
                        />
                    </div>

                    <div className="col-span-3">
                        <FormInput
                            data={data.city}
                            setData={setData}
                            id="city"
                            errors={errors}
                            placeholder="City"
                            disabled={!isEditing}
                        />
                    </div>

                    <div className="col-span-3">
                        <FormInput
                            data={data.street}
                            setData={setData}
                            id="street"
                            errors={errors}
                            placeholder="Street"
                            disabled={!isEditing}
                        />
                    </div>

                    <div className="col-span-3">
                        <FormInput
                            data={data.lot}
                            setData={setData}
                            id="lot"
                            errors={errors}
                            placeholder="Lot"
                            disabled={!isEditing}
                        />
                    </div>

                    <div className="col-span-12">
                        {isEditing ? (
                            <>
                                <FormInputFile
                                    id="cover_photo"
                                    setData={setData}
                                    maxSizeMB={5}
                                    acceptedTypes={['image/png', 'image/jpeg']}
                                    errors={errors}
                                />
                                <p className="text-xs text-gray-400 mt-1">Accepted: PNG, JPG up to 5MB</p>
                            </>
                        ) : (
                            vendorProfile?.images?.[0]?.image_url && (
                                <img
                                    src={vendorProfile.images[0].image_url}
                                    alt="Cover Photo"
                                    className="rounded-lg shadow-md w-64 h-40 object-cover"
                                />
                            )
                        )}
                    </div>

                    {/* SUBMIT / UPDATE BUTTON */}
                    {isEditing && (
                        <div className="col-span-12 flex justify-center">
                            <PrimaryButton type="submit" className="mt-4" disabled={processing} processing={processing}>
                                {isExisting ? 'Update Profile' : 'Submit Profile'}
                            </PrimaryButton>
                        </div>
                    )}
                </form>
            </div>
        </BaseVendorLayout>
    );
};

export default RegisterProfile;
