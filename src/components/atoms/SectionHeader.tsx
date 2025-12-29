import type { ChildrenProps } from "../../types/ChildrenProps.types";

interface SectionHeaderProps extends ChildrenProps {
  title: string;
}

export const SectionHeader = ({ title, children }: SectionHeaderProps) => (
  <div className="flex items-center justify-between mb-6">
    <h1 className="text-xl sm:text-2xl font-bold">{title}</h1>
    <div className="flex-1 border-b border-gray-300/20 light:border-black/30 mx-4"></div>
    {children}
  </div>
);
