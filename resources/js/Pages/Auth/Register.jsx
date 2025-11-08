import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        fullname: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Create Account" />

            <div className="min-h-screen flex flex-col md:flex-row">
                {/* Left side - Tourism Image */}
                <div
                    className="hidden md:flex md:w-1/2 bg-cover bg-center"
                    style={{
                        backgroundImage:
                            "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80')",
                    }}
                >
                    <div className="bg-black/40 w-full flex flex-col justify-center items-center text-center text-white p-8">
                        <h1 className="text-4xl font-bold mb-4">
                            Join BrandName Today
                        </h1>
                        <p className="text-lg max-w-md">
                            Start your journey with us and explore the world with ease.
                        </p>
                    </div>
                </div>

                {/* Right side - Register Form */}
                <div className="w-full md:w-1/2 flex items-center justify-center bg-white p-8 md:p-16 shadow-lg">
                    <div className="w-full max-w-md">
                        <h2 className="text-3xl font-bold text-gray-800 text-center mb-6">
                            Create your account
                        </h2>
                        <p className="text-center text-gray-500 mb-8">
                            Begin your adventure with us 🌍
                        </p>

                        <form onSubmit={submit}>
                            {/* Fullname */}
                            <div>
                                <InputLabel htmlFor="fullname" value="Full Name" />
                                <TextInput
                                    id="fullname"
                                    name="fullname"
                                    value={data.fullname}
                                    className="mt-1 block w-full"
                                    autoComplete="off"
                                    isFocused={true}
                                    onChange={(e) =>
                                        setData('fullname', e.target.value)
                                    }
                                    placeholder="John Doe"
                                    required
                                />
                                <InputError
                                    message={errors.fullname}
                                    className="mt-2"
                                />
                            </div>

                            {/* Email */}
                            <div className="mt-4">
                                <InputLabel htmlFor="email" value="Email" />
                                <TextInput
                                    id="email"
                                    type="email"
                                    name="email"
                                    value={data.email}
                                    className="mt-1 block w-full"
                                    autoComplete="username"
                                    onChange={(e) =>
                                        setData('email', e.target.value)
                                    }
                                    placeholder="you@example.com"
                                    required
                                />
                                <InputError
                                    message={errors.email}
                                    className="mt-2"
                                />
                            </div>

                            {/* Password */}
                            <div className="mt-4">
                                <InputLabel htmlFor="password" value="Password" />
                                <TextInput
                                    id="password"
                                    type="password"
                                    name="password"
                                    value={data.password}
                                    className="mt-1 block w-full"
                                    autoComplete="new-password"
                                    onChange={(e) =>
                                        setData('password', e.target.value)
                                    }
                                    placeholder="••••••••"
                                    required
                                />
                                <InputError
                                    message={errors.password}
                                    className="mt-2"
                                />
                            </div>

                            {/* Confirm Password */}
                            <div className="mt-4">
                                <InputLabel
                                    htmlFor="password_confirmation"
                                    value="Confirm Password"
                                />
                                <TextInput
                                    id="password_confirmation"
                                    type="password"
                                    name="password_confirmation"
                                    value={data.password_confirmation}
                                    className="mt-1 block w-full"
                                    autoComplete="new-password"
                                    onChange={(e) =>
                                        setData(
                                            'password_confirmation',
                                            e.target.value
                                        )
                                    }
                                    placeholder="••••••••"
                                    required
                                />
                                <InputError
                                    message={errors.password_confirmation}
                                    className="mt-2"
                                />
                            </div>

                            {/* Submit Button */}
                            <div className="mt-6">
                                <PrimaryButton
                                    className="w-full justify-center bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded-lg transition"
                                    disabled={processing}
                                >
                                    {processing ? 'Creating...' : 'Register'}
                                </PrimaryButton>
                            </div>

                            {/* Link to login */}
                            <p className="text-center text-gray-500 text-sm mt-6">
                                Already have an account?{' '}
                                <Link
                                    href={route('login')}
                                    className="text-indigo-600 hover:text-indigo-800 font-medium"
                                >
                                    Sign in
                                </Link>
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </GuestLayout>
    );
}
