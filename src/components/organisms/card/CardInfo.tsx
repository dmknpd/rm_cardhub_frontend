import { InfoField } from "../../atoms/InfoField";
import type { Card, CardFullInfo } from "../../../types/card/card.type";
import { EditCardModal } from "./EditCardModal";
import { DeleteCardModal } from "./DeleteCardModal";
import { InfoContainer } from "../../molecules/InfoContainer";

interface CardInfoProps {
  card: CardFullInfo | Card;
  isAdmin?: boolean;
}

export const CardInfo = ({ card, isAdmin }: CardInfoProps) => {
  const adminActions = isAdmin && (
    <>
      <EditCardModal card={card} />
      <DeleteCardModal card={card} />
    </>
  );

  return (
    <InfoContainer title={card.name} actions={adminActions}>
      <div className="space-y-4">
        <InfoField label="Name" value={card.name} />
        <InfoField label="Rarity" capitalize value={card.rarity} />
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
    </InfoContainer>
  );
};
