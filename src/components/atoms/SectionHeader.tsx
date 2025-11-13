import type { ChildrenProps } from "../../types/ChildrenProps.types";

interface SectionHeaderProps extends ChildrenProps {
  title: string;
}

export const SectionHeader = ({ title, children }: SectionHeaderProps) => (
  <div className="divider sm:divider-start mb-6">
    <h2 className="text-2xl font-bold">{title}</h2>
    {children}
  </div>
);
