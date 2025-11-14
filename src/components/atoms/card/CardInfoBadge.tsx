import clsx from "clsx";

interface CardInfoBadgeProps {
  info: string;
  className?: string;
}

export const CardInfoBadge = ({ info, className }: CardInfoBadgeProps) => (
  <div className={clsx("badge badge-outline text-xs font-semibold", className)}>
    {info}
  </div>
);
