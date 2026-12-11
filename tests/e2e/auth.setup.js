import { test as setup } from "@playwright/test";
import { ADMIN_STATE, admin, login } from "./helpers.js";

/* Ouvre la session admin une fois et l'enregistre pour les autres tests. */
setup("connexion à l'administration", async ({ page }) => {
    setup.skip(!admin.password, "E2E_ADMIN_PASSWORD (ou SEED_ADMIN_PASSWORD) non défini");
    await login(page);
    await page.context().storageState({ path: ADMIN_STATE });
});
