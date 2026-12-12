import { expect, test } from "@playwright/test";
import { fileURLToPath } from "node:url";
import { ADMIN_STATE, admin, watchErrors } from "./helpers.js";

const FIXTURE = fileURLToPath(new URL("./fixtures/logo-decale.svg", import.meta.url));

test.describe("logo dans les Paramètres", () => {
    test.skip(!admin.password, "E2E_ADMIN_PASSWORD (ou SEED_ADMIN_PASSWORD) non défini");
    test.use({ storageState: ADMIN_STATE });
    test.use({ viewport: { width: 1366, height: 900 } });

    test("un logo décentré est recadré, enregistré et affiché centré", async ({ page }) => {
        const errors = watchErrors(page);
        page.on("dialog", (dialog) => dialog.accept());
        await page.goto("/admin/parametres");

        await page.setInputFiles("input[type=file]", FIXTURE);
        const dialog = page.getByRole("dialog", { name: "Recadrer le logo" });
        await expect(dialog).toBeVisible();

        // Le glisser déplace le logo, puis le centrage automatique le remet en place
        const area = dialog.getByRole("application");
        const box = await area.boundingBox();
        await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
        await page.mouse.down();
        await page.mouse.move(box.x + box.width / 2 + 40, box.y + box.height / 2 + 20, { steps: 4 });
        await page.mouse.up();
        await dialog.getByRole("button", { name: "Centrer automatiquement" }).click();
        await dialog.getByRole("button", { name: "Valider le recadrage" }).click();

        await expect(page.getByText("Recadrage prêt")).toBeVisible();
        await page.getByRole("button", { name: /Enregistrer/ }).last().click();
        await expect(page.getByText("Les paramètres ont été enregistrés.")).toBeVisible();

        // Le logo enregistré est un PNG carré, centré sur le disque vert
        await page.goto("/");
        const logo = page.locator("header img").first();
        await expect(logo).toHaveAttribute("src", /\/storage\/settings\/.+\.png$/);

        const center = await logo.evaluate(async (img) => {
            await img.decode();
            const canvas = document.createElement("canvas");
            canvas.width = img.naturalWidth;
            canvas.height = img.naturalHeight;
            const ctx = canvas.getContext("2d");
            ctx.drawImage(img, 0, 0);
            const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
            let sx = 0;
            let sy = 0;
            let n = 0;
            for (let y = 0; y < canvas.height; y += 4) {
                for (let x = 0; x < canvas.width; x += 4) {
                    const i = (y * canvas.width + x) * 4;
                    if (data[i + 3] > 200 && data[i + 1] > 100 && data[i] < 80) {
                        sx += x;
                        sy += y;
                        n++;
                    }
                }
            }
            return { x: sx / n / canvas.width, y: sy / n / canvas.height, square: canvas.width === canvas.height };
        });

        expect(center.square).toBe(true);
        expect(Math.abs(center.x - 0.5)).toBeLessThan(0.03);
        expect(Math.abs(center.y - 0.5)).toBeLessThan(0.03);

        // Retour au logo officiel pour laisser la base propre
        await page.goto("/admin/parametres");
        await page.getByRole("button", { name: "Revenir au logo officiel de l'école" }).click();
        await expect(page.getByText("Le logo officiel de l'école est affiché.")).toBeVisible();
        expect(errors).toEqual([]);
    });
});
