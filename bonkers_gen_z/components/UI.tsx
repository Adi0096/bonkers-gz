import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'outline';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "px-6 py-3 font-bold uppercase tracking-wider transition-transform active:translate-x-1 active:translate-y-1 border-2 border-black";
  
  const variants = {
    primary: "bg-acid text-black shadow-neo hover:bg-lime-300",
    secondary: "bg-hotpink text-white shadow-neo hover:bg-fuchsia-400",
    danger: "bg-red-500 text-white shadow-neo hover:bg-red-400",
    outline: "bg-transparent text-acid border-acid shadow-[4px_4px_0px_0px_#ccff00] hover:bg-acid/10",
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Input: React.FC<InputProps> = ({ label, className = '', ...props }) => {
  return (
    <div className="flex flex-col gap-1 mb-4">
      {label && <label className="font-bold text-sm uppercase text-acid">{label}</label>}
      <input 
        className={`bg-surface border-2 border-white/20 p-3 text-white focus:border-acid focus:outline-none focus:shadow-[4px_4px_0px_0px_#ccff00] transition-all ${className}`}
        {...props}
      />
    </div>
  );
};

export const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => {
  return (
    <div className={`bg-surface border-2 border-white/10 p-6 shadow-neo-white/10 ${className}`}>
      {children}
    </div>
  );
};

export const Badge: React.FC<{ children: React.ReactNode; color?: 'acid' | 'pink' | 'blue' }> = ({ children, color = 'acid' }) => {
  const colors = {
    acid: 'bg-acid text-black',
    pink: 'bg-hotpink text-white',
    blue: 'bg-electric text-black'
  };
  return (
    <span className={`${colors[color]} px-2 py-1 text-xs font-bold border border-black`}>
      {children}
    </span>
  );
};