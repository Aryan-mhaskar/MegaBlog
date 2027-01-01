import React, { useId } from 'react'

const Select = ({
    options = [],
    className = '',
    label,
    ref,
    placeholder = 'Select an option',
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

            <select
                id={id}
                ref={ref}
                className={`
                    w-full
                    px-4 py-3
                    rounded-xl
                    bg-gray-50
                    text-gray-900
                    text-sm
                    border border-gray-200
                    outline-none
                    cursor-pointer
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
            >

                <option value="" disabled>
                    {placeholder}
                </option>

                {options.map((option) => (
                    <option
                        key={option.value ?? option}
                        value={option.value ?? option}
                    >
                        {option.label ?? option}
                    </option>
                ))}

            </select>

        </div>
    )
}

export default Select
