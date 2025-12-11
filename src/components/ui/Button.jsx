import React from 'react';

export default function Button({ children, variant = 'primary', className = '', ...props }) {
    const baseStyles = "px-8 py-4 font-display font-bold uppercase tracking-wider transition-all duration-200 border-2 text-sm md:text-base w-full md:w-auto text-center";

    const variants = {
        primary: "bg-accent text-page border-accent hover:bg-page hover:text-accent",
        secondary: "bg-transparent text-text-main border-text-main hover:bg-text-main hover:text-page",
        outline: "bg-transparent text-text-main border-border hover:border-text-main",
    };

    return (
        <button
            className={`${baseStyles} ${variants[variant]} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
}
