import { expect, test } from "@playwright/test";
import { ADMIN_STATE, admin, watchErrors } from "./helpers.js";

/* Chaque page s'affiche sans erreur, en français et en anglais. */

const PUBLIC_PAGES = [
    "/",
    "/cycles",
    "/admissions/maternelle",
    "/admissions/primaire",
    "/admissions/college",
    "/actualites",
    "/evenements",
    "/medias",
    "/contact",
    "/confidentialite",
    "/visite",
    "/visite-virtuelle",
    "/preinscription",
    "/suivi",
];

const ADMIN_PAGES = [
    "/admin",
    "/admin/actualites",
    "/admin/actualites/create",
    "/admin/evenements",
    "/admin/evenements/create",
    "/admin/galerie",
    "/admin/messages",
    "/admin/parametres",
    "/admin/preinscriptions",
    "/admin/tarifs",
    "/admin/utilisateurs",
    "/admin/visite-virtuelle",
    "/admin/visites",
    "/admin/visites/creneaux",
];

for (const path of PUBLIC_PAGES) {
    for (const url of [path, path === "/" ? "/en" : `/en${path}`]) {
        test(`page publique ${url}`, async ({ page }) => {
            const errors = watchErrors(page);
            const response = await page.goto(url);

            expect(response.status()).toBe(200);
            await expect(page.locator("header")).toBeVisible();
            expect(errors).toEqual([]);
        });
    }
}

test.describe("espace d'administration", () => {
    test.skip(!admin.password, "E2E_ADMIN_PASSWORD (ou SEED_ADMIN_PASSWORD) non défini");
    test.use({ storageState: ADMIN_STATE });

    for (const url of ADMIN_PAGES) {
        test(`page admin ${url}`, async ({ page }) => {
            const errors = watchErrors(page);
            const response = await page.goto(url);

            expect(response.status()).toBe(200);
            expect(page.url()).not.toContain("/login");
            expect(errors).toEqual([]);
        });
    }
});
