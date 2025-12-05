import { cn } from '../../lib/utils';

/**
 * Reusable Button component with variants and accessibility
 */
export function Button({ 
  children, 
  variant = 'primary', 
  size = 'md',
  className,
  disabled = false,
  type = 'button',
  ariaLabel,
  ...props 
}) {
  const baseStyles = 'inline-flex items-center justify-center font-semibold rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-white text-black hover:bg-gray-300 hover:scale-105 focus:ring-blue-500',
    secondary: 'bg-blue-600 text-white hover:bg-blue-700 hover:scale-105 focus:ring-blue-500',
    outline: 'border-2 border-white text-white hover:bg-white hover:text-black focus:ring-white',
    ghost: 'text-white hover:bg-white/10 focus:ring-white',
  };
  
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  return (
    <button
      type={type}
      disabled={disabled}
      className={cn(
        baseStyles,
        variants[variant],
        sizes[size],
        className
      )}
      aria-label={ariaLabel}
      {...props}
    >
      {children}
    </button>
  );
}

/**
 * Link styled as button for navigation
 */
export function ButtonLink({ 
  children, 
  href,
  variant = 'primary', 
  size = 'md',
  className,
  ariaLabel,
  ...props 
}) {
  const baseStyles = 'inline-flex items-center justify-center font-semibold rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2';
  
  const variants = {
    primary: 'bg-white text-black hover:bg-gray-300 hover:scale-105 focus:ring-blue-500',
    secondary: 'bg-blue-600 text-white hover:bg-blue-700 hover:scale-105 focus:ring-blue-500',
    outline: 'border-2 border-white text-white hover:bg-white hover:text-black focus:ring-white',
    ghost: 'text-white hover:bg-white/10 focus:ring-white',
  };
  
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  return (
    <a
      href={href}
      className={cn(
        baseStyles,
        variants[variant],
        sizes[size],
        className
      )}
      aria-label={ariaLabel}
      {...props}
    >
      {children}
    </a>
  );
}
