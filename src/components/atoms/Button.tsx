import clsx from "clsx";
import type { ChildrenProps } from "../../types/ChildrenProps.types";

interface ButtonProps extends ChildrenProps, ButtonVariant {
  isLoading?: boolean;
  disabled?: boolean;
  className?: string;
  onClick?: () => void;
}

export interface ButtonVariant {
  variant?: "accent" | "header" | "danger" | "neutral" | "ghost";
}

export const Button = ({
  variant = "accent",
  children,
  className,
  disabled,
  onClick,
}: ButtonProps) => (
  <button
    disabled={disabled}
    onClick={onClick}
    className={clsx(
      variant === "header" &&
        "rounded-md px-2 py-2 text-md font-medium transition-colors duration-200 hover:bg-white/10 light:hover:bg-neutral-300 cursor-pointer",
      variant === "accent" &&
        "btn btn-soft bg-turquoise-600 hover:bg-turquoise-500 w-full disabled:bg-gray-600 light:disabled:bg-neutral-200 light:disabled:text-black/30 light:border-neutral-200 light:hover:shadow-none",
      variant === "danger" && "btn btn-soft btn-error w-full",
      variant === "neutral" && "btn btn-soft w-full",
      variant === "ghost" &&
        "transition-colors duration-200 hover:bg-white/10 light:hover:bg-neutral-300 cursor-pointer",
      className
    )}
  >
    {children}
  </button>
);
