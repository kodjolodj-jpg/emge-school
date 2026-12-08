<?php

/*
|--------------------------------------------------------------------------
| Tarifs et informations pratiques par défaut
|--------------------------------------------------------------------------
|
| Ces valeurs reprennent les montants qui étaient écrits dans le code du
| site. Elles servent :
|   - de point de départ la première fois que l'on ouvre Admin > Tarifs ;
|   - de secours tant qu'aucune année scolaire n'est publiée.
|
| Une fois une année publiée depuis l'administration, c'est elle qui
| s'affiche partout sur le site (pages admission, cycles, FAQ).
|
| Montants en francs CFA, sans espace ni symbole.
| Unités possibles : "" (montant unique), "jour", "mois", "trimestre", "an".
|
*/

$fee = fn (string $key, string $title, int $amount, string $unit, string $description) => [
    'key' => $key,
    'title' => $title,
    'amount' => $amount,
    'unit' => $unit,
    'description' => $description,
];

// Frais identiques pour les trois cycles.
$fraisCommuns = fn (string $badge) => [
    $fee('badge', 'Frais de badge', 1000, '', $badge),
    $fee('lacoste', 'Frais de Lacoste', 3500, '', 'Complément de la tenue scolaire.'),
    $fee('ape', 'APE', 2000, '', "Cotisation Association des Parents d'Élèves (APE)."),
];

// Trois tranches, mêmes échéances pour tous les cycles.
$tranches = fn (int ...$montants) => array_map(
    fn (string $label, string $due, int $amount) => compact('label', 'due', 'amount'),
    ['Première tranche', 'Deuxième tranche', 'Troisième tranche'],
    ["À l'inscription", 'Fin novembre', 'Fin mars'],
    $montants
);

$scolarite = fn (int $amount) => $fee('scolarite', 'Scolarité annuelle', $amount, '', 'Possibilité de paiement en trois tranches.');
$cantine = fn (int $amount) => $fee('cantine', 'Cantine scolaire', $amount, 'jour', 'Service de restauration proposé aux élèves durant les jours de classe.');
$badgeValidation = "Payables lors de la validation définitive de l'inscription.";

return [

    'school_year' => '2026-2027',

    'cycles' => [

        'maternelle' => [
            'label' => 'Maternelle',
            'fees' => [
                $scolarite(105000),
                $fee('cantine', 'Cantine', 650, 'jour', 'Service de restauration scolaire.'),
                $fee('garderie', 'Garderie', 25000, 'mois', 'Assurée de 14h00 à 18h00.'),
                ...$fraisCommuns("Payable au moment de l'inscription."),
            ],
            'installments' => $tranches(55000, 35000, 15000),
            'schedule' => ['Ouverture des portes : 6h30', 'Lundi au jeudi : 8h00 à 14h00', 'Vendredi : 8h00 à 11h30'],
        ],

        'primaire' => [
            'label' => 'Primaire',
            'fees' => [$scolarite(100000), $cantine(750), ...$fraisCommuns($badgeValidation)],
            'installments' => $tranches(50000, 35000, 15000),
            'schedule' => ['Ouverture des portes : 6h30', 'Lundi au jeudi : 7h30 à 14h00', 'Vendredi : 7h30 à 13h00'],
        ],

        'college' => [
            'label' => 'Collège',
            'fees' => [$scolarite(130000), $cantine(800), ...$fraisCommuns($badgeValidation)],
            'installments' => $tranches(70000, 40000, 20000),
            'schedule' => ['Ouverture des portes : 6h30', 'Lundi au vendredi : 7h00 à 14h30', 'Mardi et vendredi après-midi : sport'],
        ],
    ],
];
