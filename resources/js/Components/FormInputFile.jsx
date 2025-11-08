import React, { useState } from "react";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import InputError from "./InputError";

const FormInputFile = ({
    id = "file",
    mimes = "PNG, JPG, GIF up to 10MB",
    setData = () => { },
    multiple = false,
    acceptedTypes = ["image/png", "image/jpeg", "image/gif"], // allowed MIME types
    maxSizeMB = 10, // max size in MB
    errors = {}
}) => {
    const [files, setFiles] = useState([]);

    const MySwal = withReactContent(Swal)


    const handleFileChange = (e) => {
        const selectedFiles = Array.from(e.target.files);
        const validFiles = [];

        selectedFiles.forEach((file) => {
            if (!acceptedTypes.includes(file.type)) {
                MySwal.fire({
                    position: "top-end",
                    icon: "warning",
                    title: `File type not allowed: ${file.name}`,
                    showConfirmButton: false,
                    timer: 2500,
                    toast: true
                })
                return
            }

            if (file.size > maxSizeMB * 1024 * 1024) {
                MySwal.fire({
                    position: "top-end",
                    icon: "warning",
                    title: `File is too big (max ${maxSizeMB}MB): ${file.name}`,
                    showConfirmButton: false,
                    timer: 2500,
                    toast: true
                })
                return
            }

            validFiles.push(file);
        });

        if (validFiles.length === 0) return;

        const updatedFiles = multiple ? [...files, ...validFiles] : validFiles;
        setFiles(updatedFiles);
        setData(id, multiple ? updatedFiles : updatedFiles[0]);
    };

    const removeFile = (index) => {
        const updatedFiles = files.filter((_, i) => i !== index);
        setFiles(updatedFiles);
        setData(id, multiple ? updatedFiles : updatedFiles[0] || null);
    };

    return (
        <div className="col-span-full">
            <label htmlFor={id} className="block text-sm font-medium text-white">
                Cover photo
            </label>

            <div className="mt-2 flex flex-col items-center rounded-lg border bg-gray-800/10 border-dashed border-gray-800 px-6 py-10">
                <div className="text-center">
                    <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                        className="mx-auto h-12 w-12 text-gray-600"
                    >
                        <path
                            d="M1.5 6a2.25 2.25 0 0 1 2.25-2.25h16.5A2.25 2.25 0 0 1 22.5 6v12a2.25 2.25 0 0 1-2.25 2.25H3.75A2.25 2.25 0 0 1 1.5 18V6ZM3 16.06V18c0 .414.336.75.75.75h16.5A.75.75 0 0 0 21 18v-1.94l-2.69-2.689a1.5 1.5 0 0 0-2.12 0l-.88.879.97.97a.75.75 0 1 1-1.06 1.06l-5.16-5.159a1.5 1.5 0 0 0-2.12 0L3 16.061Zm10.125-7.81a1.125 1.125 0 1 1 2.25 0 1.125 1.125 0 0 1-2.25 0Z"
                            clipRule="evenodd"
                            fillRule="evenodd"
                        />
                    </svg>

                    <div className="mt-4 flex text-sm text-gray-400 justify-center items-center gap-1">
                        <label
                            htmlFor={id}
                            className="relative cursor-pointer rounded-md font-semibold text-indigo-400 hover:text-indigo-300"
                        >
                            <span>Upload a file</span>
                            <input
                                id={id}
                                type="file"
                                name={id}
                                className="sr-only"
                                onChange={handleFileChange}
                                multiple={multiple}
                                accept={acceptedTypes.join(",")}
                            />
                        </label>
                        <p>or drag and drop</p>
                    </div>
                    <p className="text-xs text-gray-400">{mimes}</p>
                    <InputError message={errors[id]} className="mt-2" />

                </div>

                {/* Preview Files */}
                {files.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-4 justify-center">
                        {files.map((file, index) => {
                            const url = URL.createObjectURL(file);
                            return (
                                <div key={index} className="relative w-24 h-24 rounded overflow-hidden border">
                                    {file.type.startsWith("image/") ? (
                                        <img src={url} alt={file.name} className="w-full h-full object-cover rounded-md" />
                                    ) : (
                                        <div className="flex items-center justify-center w-full h-full bg-gray-800 rounded-xl text-gray-700 text-xs">
                                            {file.name}
                                        </div>
                                    )}
                                    <button
                                        type="button"
                                        onClick={() => removeFile(index)}
                                        className="absolute top-0 right-0 bg-red-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center hover:bg-red-600"
                                    >
                                        ×
                                    </button>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
};

export default FormInputFile;
