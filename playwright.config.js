import { defineConfig, devices } from "@playwright/test";

/*
|--------------------------------------------------------------------------
| Tests navigateur (Playwright)
|--------------------------------------------------------------------------
| Lancement : npm run test:e2e
| Le serveur Laravel est démarré automatiquement (ou réutilisé s'il tourne
| déjà). Le front doit être compilé (npm run build) et la base migrée.
| Les tests de l'administration utilisent le compte de la fondatrice créé
| par le seeder, avec le mot de passe de E2E_ADMIN_PASSWORD ou
| SEED_ADMIN_PASSWORD ; sans mot de passe, ils sont ignorés. La session
| admin est ouverte une seule fois (auth.setup.js) puis réutilisée.
*/

const port = Number(process.env.E2E_PORT || 8123);

export default defineConfig({
    testDir: "tests/e2e",
    fullyParallel: false,
    workers: 1,
    forbidOnly: !!process.env.CI,
    retries: 0,
    reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : "list",
    use: {
        baseURL: `http://127.0.0.1:${port}`,
        // Le site choisit sa langue d'après le navigateur : les tests partent du français
        locale: "fr-FR",
        trace: "off",
        screenshot: "only-on-failure",
    },
    projects: [
        // Connexion admin une seule fois : la page de connexion limite les tentatives
        { name: "connexion", testMatch: /auth\.setup\.js/ },
        {
            name: "chromium",
            use: { ...devices["Desktop Chrome"], locale: "fr-FR" },
            dependencies: ["connexion"],
        },
    ],
    webServer: {
        command: `php artisan serve --host=127.0.0.1 --port=${port}`,
        url: `http://127.0.0.1:${port}`,
        reuseExistingServer: !process.env.CI,
        timeout: 60_000,
    },
});
