import { expect, test } from "@playwright/test";
import { watchErrors } from "./helpers.js";

test.describe("navigation grand écran", () => {
    test.use({ viewport: { width: 1366, height: 800 } });

    test("pas de bandeau au-dessus de la barre de navigation", async ({ page }) => {
        await page.goto("/");
        await expect(page.locator("header").getByText("Visiter l'établissement")).toHaveCount(0);
    });

    test("le bouton Préinscription ouvre un menu à deux options", async ({ page }) => {
        const errors = watchErrors(page);
        await page.goto("/");

        const menu = page.locator("header").getByRole("button", { name: "Préinscription" });
        await menu.click();
        await expect(menu).toHaveAttribute("aria-expanded", "true");

        const options = page.locator("header").getByRole("link", { name: /^(Préinscription|Suivre mon dossier)/ });
        await expect(options).toHaveCount(2);

        // Ouvrir Admissions referme le menu Préinscription
        await page.locator("header").getByRole("button", { name: "Admissions" }).click();
        await expect(menu).toHaveAttribute("aria-expanded", "false");

        // Échap referme tout
        await page.keyboard.press("Escape");
        await expect(page.locator("header").getByRole("button", { name: "Admissions" })).toHaveAttribute("aria-expanded", "false");

        // L'option Suivre mon dossier mène à la page de suivi
        await menu.click();
        await page.locator("header").getByRole("link", { name: /^Suivre mon dossier/ }).click();
        await expect(page).toHaveURL(/\/suivi$/);
        expect(errors).toEqual([]);
    });

    test("le menu Préinscription est traduit en anglais", async ({ page }) => {
        await page.goto("/en");
        await page.locator("header").getByRole("button", { name: "Pre-registration" }).click();
        await expect(page.locator("header").getByRole("link", { name: /^Track My Application/ })).toBeVisible();
    });
});

test.describe("navigation mobile", () => {
    test.use({ viewport: { width: 390, height: 844 } });

    for (const scroll of [0, 600]) {
        test(`le menu mobile remplit l'écran (défilement ${scroll} px)`, async ({ page }) => {
            await page.goto("/");
            await page.evaluate((y) => window.scrollTo(0, y), scroll);
            await page.getByRole("button", { name: "Ouvrir le menu" }).click();

            const menu = page.locator("#menu-mobile");
            await expect(menu.getByRole("link", { name: "Nos cycles" })).toBeVisible();
            await expect(menu.getByRole("link", { name: "Suivre mon dossier" })).toBeVisible();

            const box = await menu.boundingBox();
            const header = await page.locator("header").boundingBox();
            expect(box.height).toBeGreaterThan(600);
            expect(Math.abs(box.y - (header.y + header.height))).toBeLessThanOrEqual(4);
        });
    }
});

// Les éléments de la barre ne doivent jamais se chevaucher, dans les deux langues
for (const [width, path] of [[1280, "/"], [1280, "/en"], [1536, "/"], [1536, "/en"]]) {
    test.describe(`barre de navigation à ${width} px (${path})`, () => {
        test.use({ viewport: { width, height: 800 } });

        test("aucun élément ne se chevauche", async ({ page }) => {
            await page.goto(path);
            await expect(page.locator("header nav").first()).toBeVisible();
            const gaps = await page.evaluate(() => {
                const nav = document.querySelector("header nav");
                const logo = document.querySelector("header a").getBoundingClientRect();
                const actions = nav.nextElementSibling.getBoundingClientRect();
                const items = [...nav.children].map((item) => item.getBoundingClientRect());
                return {
                    logo: items[0].left - logo.right,
                    actions: actions.left - items[items.length - 1].right,
                    items: Math.min(...items.slice(1).map((box, i) => box.left - items[i].right)),
                    rows: new Set(items.map((box) => Math.round(box.top))).size,
                };
            });
            expect(gaps.logo).toBeGreaterThanOrEqual(16);
            expect(gaps.actions).toBeGreaterThanOrEqual(16);
            expect(gaps.items).toBeGreaterThanOrEqual(0);
            expect(gaps.rows).toBe(1);
        });
    });
}
