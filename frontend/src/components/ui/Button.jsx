export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  type = 'button',
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer';

  const variants = {
    primary:
      'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-md shadow-blue-600/20 focus:ring-blue-500',
    secondary:
      'bg-cyan-500 hover:bg-cyan-600 text-white shadow-md shadow-cyan-500/20 focus:ring-cyan-400',
    accent:
      'bg-orange-400 hover:bg-orange-500 text-white shadow-md shadow-orange-400/20 focus:ring-orange-400',
    outline:
      'border border-slate-300 dark:border-slate-700 bg-white dark:bg-navy-800 text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-navy-700 focus:ring-blue-500',
    ghost:
      'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800 focus:ring-slate-400',
  };

  const sizes = {
    sm: 'px-3.5 py-2 text-sm',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-6 py-3.5 text-base',
  };

  return (
    <button
      type={type}
      disabled={disabled}
      className={`${base} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
