import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost';
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ variant = 'primary', children, className = '', ...props }) => {
  const baseStyles = "inline-flex items-center justify-center px-6 py-3 text-sm font-medium tracking-wide transition-all duration-300 rounded-sm focus:outline-none";
  
  const variants = {
    primary: "bg-brand text-black hover:bg-brand-dim hover:shadow-[0_0_15px_rgba(57,255,20,0.4)]",
    outline: "border border-brand text-brand hover:bg-brand hover:text-black",
    ghost: "text-neutral-500 hover:text-brand dark:text-neutral-400 dark:hover:text-brand"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;