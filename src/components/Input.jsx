import React, { useId } from 'react'

const Input = ({
    label,
    type = 'text',
    className = '',
    ref,
    ...props
}) => {
    const id = useId()

    return (
        <div className="w-full">
            {label && (
                <label
                    htmlFor={id}
                    className="block mb-2 text-sm font-semibold text-gray-700"
                >
                    {label}
                </label>
            )}

            <input
                id={id}
                type={type}
                ref={ref}
                className={`
                    w-full
                    px-4 py-3
                    rounded-xl
                    bg-gray-50
                    text-gray-900
                    text-sm
                    border border-gray-200
                    placeholder:text-gray-400
                    outline-none
                    transition-all duration-300
                    hover:border-gray-300
                    focus:bg-white
                    focus:border-indigo-500
                    focus:ring-4
                    focus:ring-indigo-100
                    disabled:bg-gray-100
                    disabled:cursor-not-allowed
                    ${className}
                `}
                {...props}
            />
        </div>
    )
}

export default Input
