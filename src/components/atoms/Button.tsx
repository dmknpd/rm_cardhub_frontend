import clsx from "clsx";
import type { ChildrenProps } from "../../types/ChildrenProps.types";

interface ButtonProps extends ChildrenProps {
  isLoading?: boolean;
  disabled?: boolean;
  className?: string;
}

export const Button = ({
  isLoading,
  children,
  className,
  disabled,
}: ButtonProps) => (
  <button
    disabled={disabled || isLoading}
    className={clsx(
      "btn btn-soft bg-turquoise-600 hover:bg-turquoise-500 w-full disabled:bg-gray-600",
      className
    )}
  >
    {isLoading ? <div className="button_loader"></div> : children}
  </button>
);
