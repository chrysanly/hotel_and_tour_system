import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('login'), { onFinish: () => reset('password') });
    };

    return (
        <GuestLayout>
            <Head title="Sign In" />

            <div className="min-h-screen w-full flex flex-col md:flex-row">
                {/* Left side - Image / Branding */}
                <div
                    className="hidden md:flex md:w-1/2 bg-cover bg-center"
                    style={{
                        backgroundImage:
                            "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80')",
                    }}
                >
                    <div className="bg-black/40 w-full flex flex-col justify-center items-center text-center text-white p-8">
                        <h1 className="text-4xl font-bold mb-4">
                            Welcome to BradName
                        </h1>
                        <p className="text-lg max-w-md">
                            Explore amazing destinations and book your dream
                            vacation effortlessly.
                        </p>
                    </div>
                </div>

                {/* Right side - Login Form */}
                <div className="w-full md:w-1/2 flex items-center justify-center bg-white p-8 md:p-16 shadow-lg">
                    <div className="w-full max-w-md">
                        {status && (
                            <div className="mb-4 text-sm font-medium text-green-600">
                                {status}
                            </div>
                        )}

                        <h2 className="text-3xl font-bold text-gray-800 text-center mb-6">
                            Sign in to your account
                        </h2>
                        <p className="text-center text-gray-500 mb-8">
                            Plan your next vacation today ✈️
                        </p>

                        <form onSubmit={submit}>
                            {/* Email */}
                            <div>
                                <InputLabel htmlFor="email" value="Email" />
                                <TextInput
                                    id="email"
                                    type="email"
                                    name="email"
                                    value={data.email}
                                    className="mt-1 block w-full"
                                    autoComplete="username"
                                    isFocused={true}
                                    onChange={(e) =>
                                        setData('email', e.target.value)
                                    }
                                    placeholder="you@example.com"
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
                                    autoComplete="current-password"
                                    onChange={(e) =>
                                        setData('password', e.target.value)
                                    }
                                    placeholder="••••••••"
                                />
                                <InputError
                                    message={errors.password}
                                    className="mt-2"
                                />
                            </div>

                            {/* Remember Me */}
                            <div className="mt-4 flex items-center justify-between">
                                <label className="flex items-center">
                                    <Checkbox
                                        name="remember"
                                        checked={data.remember}
                                        onChange={(e) =>
                                            setData('remember', e.target.checked)
                                        }
                                    />
                                    <span className="ml-2 text-sm text-gray-600">
                                        Remember me
                                    </span>
                                </label>

                                {canResetPassword && (
                                    <Link
                                        href={route('password.request')}
                                        className="text-sm text-indigo-600 hover:text-indigo-800"
                                    >
                                        Forgot password?
                                    </Link>
                                )}
                            </div>

                            {/* Button */}
                            <div className="mt-6">
                                <PrimaryButton
                                    className="w-full justify-center bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded-lg transition"
                                    disabled={processing}
                                >
                                    {processing ? 'Logging in...' : 'Log in'}
                                </PrimaryButton>
                            </div>

                            <p className="text-center text-gray-500 text-sm mt-6">
                                Don’t have an account?{' '}
                                <Link
                                    href={route('register')}
                                    className="text-indigo-600 hover:text-indigo-800 font-medium"
                                >
                                    Sign up
                                </Link>
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </GuestLayout>
    );
}
