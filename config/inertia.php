<?php

/*
|--------------------------------------------------------------------------
| Inertia : emplacement des pages
|--------------------------------------------------------------------------
| Les pages React du site sont dans resources/js/Pages (avec une majuscule).
| Le paquet cherche par défaut dans resources/js/pages : sous Windows et
| macOS la casse est ignorée, mais sous Linux (serveurs, intégration
| continue) les tests ne trouvaient pas les pages. Les autres réglages
| d'Inertia gardent les valeurs par défaut du paquet.
*/

return [

    'pages' => [

        'ensure_pages_exist' => false,

        'paths' => [
            resource_path('js/Pages'),
        ],

        'extensions' => [
            'js',
            'jsx',
            'svelte',
            'ts',
            'tsx',
            'vue',
        ],

    ],

];
