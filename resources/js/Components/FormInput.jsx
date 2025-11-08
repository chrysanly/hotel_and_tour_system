import React from 'react';
import InputError from './InputError';
import InputLabel from './InputLabel';
import TextInput from './TextInput';

export default function FormInput({
    id = '',
    label = '',
    placeholder = '',
    setData = () => { },
    data = '',
    className = '',
    type = 'text',
    errors = {},
    disabled,
}) {

    return (
        <div className="w-full">
            {label && (
                <InputLabel htmlFor={id} value={label} className="block text-sm font-medium text-gray-700 mb-1" />
            )}

            <TextInput
                id={id}
                type={type}
                name={id}
                value={data}
                onChange={(e) => setData(id, e.target.value)}
                className={`w-full border-gray-300 focus:border-gray-900 focus:ring-gray-900 text-sm rounded-md ${className} ${disabled && 'disabled:bg-gray-200/50'} `}
                placeholder={placeholder}
                disabled={disabled}
            />

            <InputError message={errors[id]} className="mt-2" />
        </div>
    );
}
