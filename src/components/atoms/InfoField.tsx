import type { ReactNode } from "react";

interface InfoFieldProps {
  label: string;
  value: string | ReactNode;
}

export const InfoField = ({ label, value }: InfoFieldProps) => (
  <div className="flex justify-between items-center border-b border-gray-700 pb-2 text-sm lg:text-base">
    <span className="text-gray-400">{label}:</span>
    <span className="font-medium capitalize">{value}</span>
  </div>
);
