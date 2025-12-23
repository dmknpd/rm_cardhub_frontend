import clsx from "clsx";

interface RarityBadgeProps {
  rarity: string;
}

export const CardRarityBadge = ({ rarity }: RarityBadgeProps) => {
  const badgeClass = clsx(
    "absolute top-2 left-3 badge badge-lg text-xs font-bold uppercase ",
    {
      "badge-warning": rarity === "legendary",
      "bg-purple-500 border-0": rarity === "epic",
      "badge-info": rarity === "rare",
      "badge-ghost": rarity === "common",
    }
  );

  return <div className={badgeClass}>{rarity}</div>;
};
