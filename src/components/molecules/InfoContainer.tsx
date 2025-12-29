import type { ReactNode } from "react";
import type { ChildrenProps } from "../../types/ChildrenProps.types";
import clsx from "clsx";

interface InfoContainerProps extends ChildrenProps {
  title?: string;
  actions?: ReactNode;
  className?: string;
}

export const InfoContainer = ({
  title,
  children,
  className,
  actions,
}: InfoContainerProps) => {
  return (
    <div
      className={clsx(
        "max-w-xl w-full bg-gray-800 light:bg-neutral-100 light:border-neutral-200 light:border-2 rounded-lg shadow-lg p-6",
        className
      )}
    >
      {(title || actions) && (
        <div className="flex justify-between items-center mb-6">
          {title && <h1 className="text-2xl font-semibold">{title}</h1>}
          {actions && <div className="flex gap-2">{actions}</div>}
        </div>
      )}
      {children}
    </div>
  );
};
