import { InfoField } from "../../../atoms/InfoField";
import { InfoContainer } from "../../../molecules/InfoContainer";
import { useI18n } from "../../../../hooks/i18n/useI18n";
import type { UserCardsStats } from "../../../../types/user/user-card/user-card.type";

interface UserCardInfoBlockProps {
  userCardsStats?: UserCardsStats;
}

export const UserCardInfoBlock = ({
  userCardsStats,
}: UserCardInfoBlockProps) => {
  const { t } = useI18n();

  if (!userCardsStats) return null;

  return (
    <InfoContainer title="Collection Stats" className="mx-auto">
      <div className="space-y-4">
        <InfoField
          label={t("cards.rarity.common")}
          value={userCardsStats.byRarity.common}
        />

        <InfoField
          label={t("cards.rarity.rare")}
          value={userCardsStats.byRarity.rare}
          labelClass="text-sky-500"
        />

        <InfoField
          label={t("cards.rarity.epic")}
          value={userCardsStats.byRarity.epic}
          labelClass="text-purple-500"
        />

        <InfoField
          label={t("cards.rarity.legendary")}
          value={userCardsStats.byRarity.legendary}
          labelClass="text-amber-400"
        />

        <InfoField label={t("common.total")} value={userCardsStats.total} />
      </div>
    </InfoContainer>
  );
};
