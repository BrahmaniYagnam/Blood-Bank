/**
 * Reusable Button Component
 * Supports different variants, sizes, and states
 */
const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  onClick,
  type = 'button',
  className = '',
  ...props
}) => {
  // Variant styles
  const variants = {
    primary: 'bg-medical-teal text-white hover:bg-teal-700 hover:shadow-lg hover:shadow-teal-500/30 disabled:bg-slate-300 dark:disabled:bg-slate-700 disabled:shadow-none hover:-translate-y-0.5 active:translate-y-0',
    secondary: 'bg-slate-200 text-slate-700 hover:bg-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 disabled:bg-slate-100 dark:disabled:bg-slate-900 hover:-translate-y-0.5 active:translate-y-0',
    danger: 'bg-red-600 text-white hover:bg-red-700 hover:shadow-lg hover:shadow-red-500/30 disabled:bg-red-300 dark:disabled:bg-red-900/50 disabled:shadow-none hover:-translate-y-0.5 active:translate-y-0',
    outline: 'bg-transparent border-2 border-medical-teal text-medical-teal hover:bg-medical-teal/10 dark:hover:bg-medical-teal/20 hover:-translate-y-0.5 active:translate-y-0',
    success: 'bg-green-600 text-white hover:bg-green-700 hover:shadow-lg hover:shadow-green-500/30 disabled:bg-green-300 dark:disabled:bg-green-900/50 disabled:shadow-none hover:-translate-y-0.5 active:translate-y-0',
  };

  // Size styles
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`
        ${variants[variant]}
        ${sizes[size]}
        rounded-lg font-medium
        transition-all duration-200
        disabled:cursor-not-allowed disabled:opacity-60
        flex items-center justify-center gap-2
        ${className}
      `}
      {...props}
    >
      {loading && (
        <svg
          className="animate-spin h-5 w-5"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}
      {children}
    </button>
  );
};

export default Button;