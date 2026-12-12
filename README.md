# Site du Complexe Scolaire Bilingue E.M.G.E.

Site public bilingue (français et anglais) et espace d'administration de l'école.

Le site public présente l'école, les cycles, les admissions et les frais, les actualités, les événements, les médias et la visite virtuelle. Les familles peuvent y prendre rendez-vous, déposer une préinscription et suivre leur dossier. L'espace d'administration sert à gérer les contenus, les visites, les préinscriptions, les messages, les tarifs, les utilisateurs et les paramètres de l'établissement, logo compris.

## Technologies

Laravel 13 (PHP 8.4 ou plus), Inertia, React 19, Tailwind CSS 4 et Vite. La base de données par défaut est SQLite. Les icônes viennent de lucide-react.

## Installation en local

Il faut PHP 8.4 ou plus (avec les extensions gd, intl, mbstring, pdo_sqlite et zip), Composer et Node.js 22.

```bash
composer setup
```

Cette commande installe les dépendances PHP et JavaScript, crée le fichier `.env`, génère la clé de l'application, crée la base et compile le front.

Créer ensuite les comptes d'administration :

```bash
php artisan db:seed
```

Le seeder crée deux comptes, celui de la fondatrice (`fondatrice@emge.tg`) et celui du secrétariat (`secretariat@emge.tg`). Leur mot de passe est celui de `SEED_ADMIN_PASSWORD` dans `.env`. Si la variable est vide, un mot de passe aléatoire est affiché une seule fois dans le terminal. Les comptes déjà présents ne sont jamais modifiés.

Pour que les images envoyées dans l'administration s'affichent :

```bash
php artisan storage:link
```

## Lancer le projet

```bash
composer dev
```

Une seule commande démarre le serveur Laravel, la file d'attente, l'affichage des journaux et Vite. Le site est alors sur http://localhost:8000 et l'administration sur http://localhost:8000/admin.

## Tests

Les tests PHP (66 tests) :

```bash
php artisan test
```

Les tests dans un navigateur (47 tests, avec Playwright) vérifient que toutes les pages s'affichent sans erreur, en français et en anglais, ainsi que les menus et le recadrage du logo. Installer le navigateur une seule fois :

```bash
npm run test:e2e:install
```

Puis, avec le front compilé (`npm run build`) et une base préparée par le seeder :

```bash
npm run test:e2e
```

Les tests de l'administration utilisent le compte de la fondatrice avec le mot de passe de `SEED_ADMIN_PASSWORD` (ou de `E2E_ADMIN_PASSWORD`). Sans mot de passe, ils sont ignorés.

Le style du code PHP se vérifie avec Pint :

```bash
vendor/bin/pint --test
```

Ces trois vérifications tournent automatiquement sur GitHub à chaque pull request et à chaque envoi sur `main` (fichier `.github/workflows/tests.yml`), en plus de l'analyse SonarCloud.

## Mise en production

### Serveur

Il faut PHP 8.4 ou plus, avec les extensions gd, intl, mbstring, pdo_sqlite (ou pdo_mysql) et zip, ainsi que Composer et Node.js 22 pour compiler le front. La racine web du site doit pointer vers le dossier `public`.

### Fichier .env de production

Partir de `.env.example` et modifier au minimum :

| Variable | Valeur en production |
| --- | --- |
| `APP_ENV` | `production` |
| `APP_DEBUG` | `false` (sinon les erreurs affichent des détails internes aux visiteurs) |
| `APP_URL` | l'adresse réelle du site, en https |
| `APP_KEY` | générée par `php artisan key:generate`, à ne jamais changer ensuite |
| `LOG_LEVEL` | `warning` |
| `MAIL_MAILER`, `MAIL_HOST`, `MAIL_PORT`, `MAIL_USERNAME`, `MAIL_PASSWORD` | les réglages SMTP de la messagerie de l'école |
| `MAIL_FROM_ADDRESS` | l'adresse d'envoi de l'école (pas `hello@example.com`) |
| `SEED_ADMIN_PASSWORD` | vide, pour obtenir des mots de passe aléatoires, à changer après la première connexion |
| `DEEPL_API_KEY` | facultatif, pour la traduction automatique des contenus en anglais |

Avec `MAIL_MAILER=log`, aucun e-mail ne part : les familles ne recevraient ni confirmation ni décision.

### Déploiement et mises à jour

```bash
composer install --no-dev --optimize-autoloader
```

```bash
npm ci
```

```bash
npm run build
```

```bash
php artisan migrate --force
```

```bash
php artisan storage:link
```

```bash
php artisan optimize
```

`php artisan optimize` met en cache la configuration, les routes et les vues. Il faut le relancer après chaque mise à jour du code ou du `.env`. Au premier déploiement seulement, lancer aussi `php artisan db:seed --force` pour créer les comptes d'administration.

### Tâches planifiées

Les rappels de visite (`visites:send-reminders`) et la clôture des visites passées (`visites:complete-past`) tournent toutes les quinze minutes, à condition qu'une tâche cron lance le planificateur de Laravel chaque minute :

```
* * * * * cd /chemin/vers/le/site && php artisan schedule:run >> /dev/null 2>&1
```

### File d'attente

Les e-mails et notifications passent par la file d'attente (`QUEUE_CONNECTION=database`). Un processus doit la traiter en permanence, par exemple avec Supervisor :

```
[program:emge-queue]
command=php /chemin/vers/le/site/artisan queue:work --sleep=3 --tries=3 --max-time=3600
autostart=true
autorestart=true
user=www-data
stopwaitsecs=3600
```

Après chaque mise à jour du code, lancer `php artisan queue:restart` pour que le processus reprenne le nouveau code. Sur un hébergement mutualisé sans Supervisor, une tâche cron peut lancer `php artisan queue:work --stop-when-empty` chaque minute.

### Commandes utiles

`php artisan emge:reinitialiser` vide les préinscriptions, les visites, les messages et les notifications, et remet les compteurs à zéro (utile pour repartir d'une base propre avant l'ouverture). Une confirmation est demandée, sauf avec `--force`.
