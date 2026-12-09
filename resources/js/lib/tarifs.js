import { usePage } from "@inertiajs/react";
import { t, dateLocale } from "./i18n";
import {
    Baby,
    BadgeCheck,
    Bus,
    FileText,
    Receipt,
    Shirt,
    Utensils,
    WalletCards,
} from "lucide-react";

/*
|--------------------------------------------------------------------------
| Tarifs et infos pratiques
|--------------------------------------------------------------------------
| Source unique : l'année publiée dans Admin > Tarifs, partagée par Laravel
| sur toutes les pages (props.tarifs). Aucun montant n'est écrit dans les pages.
*/

export const CYCLE_KEYS = ["maternelle", "primaire", "college"];

const UNIT_LABELS = {
    jour: t("/ jour"),
    mois: t("/ mois"),
    trimestre: t("/ trimestre"),
    an: t("/ an"),
};

const FEE_ICONS = {
    scolarite: WalletCards,
    cantine: Utensils,
    garderie: Baby,
    badge: BadgeCheck,
    lacoste: Shirt,
    tenue: Shirt,
    transport: Bus,
    ape: FileText,
};

export function useTarifs() {
    const { tarifs } = usePage().props;

    return tarifs ?? { school_year: "", cycles: {} };
}

export function useCycleTarifs(cycle) {
    const tarifs = useTarifs();

    return {
        schoolYear: tarifs.school_year,
        ...(tarifs.cycles?.[cycle] ?? { label: "", fees: [], installments: [], schedule: [] }),
    };
}

/** 105000 -> "105 000 FCFA" (espaces insécables, pas de retour à la ligne). */
export function formatAmount(amount) {
    const n = Number(amount) || 0;

    return `${new Intl.NumberFormat(dateLocale).format(n).replace(/\s/g, " ")} FCFA`;
}

/** Montant avec son unité : "650 FCFA / jour". */
export function formatFee(fee) {
    const unit = UNIT_LABELS[fee?.unit] ?? "";

    return unit ? `${formatAmount(fee.amount)} ${unit}` : formatAmount(fee?.amount);
}

export function feeIcon(fee) {
    const key = (fee?.key || fee?.title || "").toLowerCase();
    const match = Object.keys(FEE_ICONS).find((k) => key.includes(k));

    return match ? FEE_ICONS[match] : Receipt;
}

/** Frais prêts à afficher : titre, montant formaté, description et icône. */
export function displayFees(fees = []) {
    return fees.map((fee) => ({
        ...fee,
        amountLabel: formatFee(fee),
        icon: feeIcon(fee),
    }));
}

export function scolarite(fees = []) {
    return fees.find((f) => f.key === "scolarite") ?? fees[0] ?? null;
}
