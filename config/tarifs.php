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

return [

    'school_year' => '2026-2027',

    'cycles' => [

        'maternelle' => [
            'label' => 'Maternelle',
            'fees' => [
                ['key' => 'scolarite', 'title' => 'Scolarité annuelle', 'amount' => 105000, 'unit' => '', 'description' => 'Possibilité de paiement en trois tranches.'],
                ['key' => 'cantine', 'title' => 'Cantine', 'amount' => 650, 'unit' => 'jour', 'description' => 'Service de restauration scolaire.'],
                ['key' => 'garderie', 'title' => 'Garderie', 'amount' => 25000, 'unit' => 'mois', 'description' => 'Assurée de 14h00 à 18h00.'],
                ['key' => 'badge', 'title' => 'Frais de badge', 'amount' => 1000, 'unit' => '', 'description' => "Payable au moment de l'inscription."],
                ['key' => 'lacoste', 'title' => 'Frais de Lacoste', 'amount' => 3500, 'unit' => '', 'description' => 'Complément de la tenue scolaire.'],
                ['key' => 'ape', 'title' => 'APE', 'amount' => 2000, 'unit' => '', 'description' => "Cotisation Association des Parents d'Élèves (APE)."],
            ],
            'installments' => [
                ['label' => 'Première tranche', 'due' => "À l'inscription", 'amount' => 55000],
                ['label' => 'Deuxième tranche', 'due' => 'Fin novembre', 'amount' => 35000],
                ['label' => 'Troisième tranche', 'due' => 'Fin mars', 'amount' => 15000],
            ],
            'schedule' => [
                'Ouverture des portes : 6h30',
                'Lundi au jeudi : 8h00 à 14h00',
                'Vendredi : 8h00 à 11h30',
            ],
        ],

        'primaire' => [
            'label' => 'Primaire',
            'fees' => [
                ['key' => 'scolarite', 'title' => 'Scolarité annuelle', 'amount' => 100000, 'unit' => '', 'description' => 'Possibilité de paiement en trois tranches.'],
                ['key' => 'cantine', 'title' => 'Cantine scolaire', 'amount' => 750, 'unit' => 'jour', 'description' => 'Service de restauration proposé aux élèves durant les jours de classe.'],
                ['key' => 'badge', 'title' => 'Frais de badge', 'amount' => 1000, 'unit' => '', 'description' => "Payables lors de la validation définitive de l'inscription."],
                ['key' => 'lacoste', 'title' => 'Frais de Lacoste', 'amount' => 3500, 'unit' => '', 'description' => 'Complément de la tenue scolaire.'],
                ['key' => 'ape', 'title' => 'APE', 'amount' => 2000, 'unit' => '', 'description' => "Cotisation Association des Parents d'Élèves (APE)."],
            ],
            'installments' => [
                ['label' => 'Première tranche', 'due' => "À l'inscription", 'amount' => 50000],
                ['label' => 'Deuxième tranche', 'due' => 'Fin novembre', 'amount' => 35000],
                ['label' => 'Troisième tranche', 'due' => 'Fin mars', 'amount' => 15000],
            ],
            'schedule' => [
                'Ouverture des portes : 6h30',
                'Lundi au jeudi : 7h30 à 14h00',
                'Vendredi : 7h30 à 13h00',
            ],
        ],

        'college' => [
            'label' => 'Collège',
            'fees' => [
                ['key' => 'scolarite', 'title' => 'Scolarité annuelle', 'amount' => 130000, 'unit' => '', 'description' => 'Possibilité de paiement en trois tranches.'],
                ['key' => 'cantine', 'title' => 'Cantine scolaire', 'amount' => 800, 'unit' => 'jour', 'description' => 'Service de restauration proposé aux élèves durant les jours de classe.'],
                ['key' => 'badge', 'title' => 'Frais de badge', 'amount' => 1000, 'unit' => '', 'description' => "Payables lors de la validation définitive de l'inscription."],
                ['key' => 'lacoste', 'title' => 'Frais de Lacoste', 'amount' => 3500, 'unit' => '', 'description' => 'Complément de la tenue scolaire.'],
                ['key' => 'ape', 'title' => 'APE', 'amount' => 2000, 'unit' => '', 'description' => "Cotisation Association des Parents d'Élèves (APE)."],
            ],
            'installments' => [
                ['label' => 'Première tranche', 'due' => "À l'inscription", 'amount' => 70000],
                ['label' => 'Deuxième tranche', 'due' => 'Fin novembre', 'amount' => 40000],
                ['label' => 'Troisième tranche', 'due' => 'Fin mars', 'amount' => 20000],
            ],
            'schedule' => [
                'Ouverture des portes : 6h30',
                'Lundi au vendredi : 7h00 à 14h30',
                'Mardi et vendredi après-midi : sport',
            ],
        ],
    ],
];
