import { InfoField } from "../../atoms/InfoField";
import type { Card, CardFullInfo } from "../../../types/card/card.type";
import { EditCardModal } from "./EditCardModal";
import { DeleteCardModal } from "./DeleteCardModal";
import { InfoContainer } from "../../molecules/InfoContainer";
import { useI18n } from "../../../hooks/i18n/useI18n";

interface CardInfoProps {
  card: CardFullInfo | Card;
  isAdmin?: boolean;
}

export const CardInfo = ({ card, isAdmin }: CardInfoProps) => {
  const { t } = useI18n();

  const adminActions = isAdmin && (
    <>
      <EditCardModal card={card} />
      <DeleteCardModal card={card} />
    </>
  );

  return (
    <InfoContainer title={card.name} actions={adminActions}>
      <div className="space-y-4">
        <InfoField label={t("cards.form.name")} value={card.name} />
        <InfoField
          label={t("cards.form.rarity")}
          capitalize
          value={card.rarity}
        />
        <InfoField
          label={t("cards.form.characterType")}
          value={card.character_type}
        />
        {isAdmin && (
          <>
            <InfoField
              label={t("cards.active")}
              value={card.active ? t("common.yes") : t("common.no")}
            />
            <InfoField label={t("card.source")} value={card.source} />
          </>
        )}
        <InfoField
          label={t("common.createdAt")}
          value={new Date(card.created_at).toLocaleDateString()}
        />
      </div>
    </InfoContainer>
  );
};
