import { InfoField } from "../../atoms/InfoField";
import type { CardFullInfo } from "../../../types/card/card.type";
import { EditCardModal } from "./EditCardModal";
import { DeleteCardModal } from "./DeleteCardModal";

interface CardInfoProps {
  card: CardFullInfo;
  isAdmin: boolean;
}

export const CardInfo = ({ card, isAdmin }: CardInfoProps) => {
  return (
    <div className="max-w-xl w-full bg-gray-800 rounded-lg shadow-lg p-6">
      <div className="flex justify-between">
        <h1 className="text-2xl font-semibold mb-6">{card.name}</h1>
        {isAdmin && (
          <span className="flex">
            <EditCardModal card={card} />
            <DeleteCardModal card={card} />
          </span>
        )}
      </div>

      <div className="space-y-4">
        <InfoField label="Name" value={card.name} />

        <InfoField label="Rarity" value={card.rarity} />

        <InfoField label="Character Type" value={card.character_type} />

        {isAdmin && (
          <>
            <InfoField label="Active" value={card.active ? "yes" : "no"} />
            <InfoField label="Source" value={card.source} />
          </>
        )}

        <InfoField
          label="Created At"
          value={new Date(card.created_at).toLocaleDateString()}
        />
      </div>
    </div>
  );
};
