import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline";
  size?: "sm" | "lg";
  asChild?: boolean;
  children: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = "", variant = "default", size = "sm", asChild = false, children, ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center font-semibold transition-all";
    const variantStyles: Record<string, string> = {
      default: "bg-[#0F766E] text-white hover:bg-[#0F766E]/90",
      outline: "border-2 border-[#103056]/15 text-[#103056] hover:bg-white",
    };
    const sizeStyles: Record<string, string> = {
      sm: "px-4 py-2 text-sm",
      lg: "h-14 px-8 text-lg",
    };

    const combined = `${baseStyles} ${variantStyles[variant] ?? variantStyles.default} ${sizeStyles[size] ?? sizeStyles.sm} ${className}`.trim();

    if (asChild && React.isValidElement<{ className?: string }>(children)) {
      return React.cloneElement(children, { className: combined });
    }

    return (
      <button ref={ref} className={combined} {...props}>
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button };
