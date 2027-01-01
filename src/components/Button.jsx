const Button = ({
    children,
    type = 'button',
    bgColor = 'bg-indigo-600',
    textColor = 'text-white',
    className = '',
    ...props
}) => {

    return (
        <button
            type={type}
            className={`
                inline-flex items-center justify-center
                px-5 py-2.5
                rounded-xl
                font-semibold text-sm
                shadow-md
                transition-all duration-300 ease-in-out
                hover:-translate-y-0.5
                hover:shadow-lg
                active:scale-95
                focus:outline-none focus:ring-2
                focus:ring-indigo-400 focus:ring-offset-2
                disabled:opacity-50
                disabled:cursor-not-allowed
                disabled:hover:translate-y-0
                ${bgColor}
                ${textColor}
                ${className}
            `}
            {...props}
        >
            {children}
        </button>
    )
}

export default Button
