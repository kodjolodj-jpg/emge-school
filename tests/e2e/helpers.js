/*
|--------------------------------------------------------------------------
| Outils communs aux tests navigateur
|--------------------------------------------------------------------------
*/

/** Note toute erreur JavaScript ou erreur de console de la page. */
export function watchErrors(page) {
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
        if (message.type() === "error") errors.push(message.text());
    });
    return errors;
}

export const admin = {
    email: process.env.E2E_ADMIN_EMAIL || "fondatrice@emge.tg",
    password: process.env.E2E_ADMIN_PASSWORD || process.env.SEED_ADMIN_PASSWORD || "",
};

/** Session admin enregistrée par auth.setup.js et réutilisée par les tests. */
export const ADMIN_STATE = "test-results/.auth/admin.json";

/** Connexion à l'espace d'administration. */
export async function login(page) {
    await page.goto("/admin/login");
    await page.fill("input[type=email]", admin.email);
    await page.fill("input[type=password]", admin.password);
    await page.locator("button[type=submit]").click();
    await page.waitForURL((url) => !url.pathname.endsWith("/login"));
}
