import clsx from "clsx";
import type { ChildrenProps } from "../../types/ChildrenProps.types";

interface ButtonProps extends ChildrenProps {
  variant?: "accent" | "header";
  isLoading?: boolean;
  disabled?: boolean;
  className?: string;
  onClick?: () => void;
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
      variant === "header"
        ? "rounded-md px-3 py-2 text-md font-medium transition-colors duration-200 hover:bg-white/10 cursor-pointer"
        : "btn btn-soft bg-turquoise-600 hover:bg-turquoise-500 w-full disabled:bg-gray-600",
      className
    )}
  >
    {children}
  </button>
);
