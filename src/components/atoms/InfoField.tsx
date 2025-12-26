import clsx from "clsx";
import type { ReactNode } from "react";

interface InfoFieldProps {
  label: string;
  value: string | ReactNode;
  capitalize?: boolean;
}

export const InfoField = ({ label, value, capitalize }: InfoFieldProps) => (
  <div className="flex justify-between items-center border-b border-gray-700 light:border-black/30 pb-2 text-sm lg:text-base">
    <span className="text-gray-400 light:text-black/50">{label}:</span>
    <span className={clsx("font-medium", capitalize && "capitalize")}>
      {value}
    </span>
  </div>
);
