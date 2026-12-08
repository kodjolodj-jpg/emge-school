/*
|--------------------------------------------------------------------------
| Couleur d'un cycle (bleu, vert, indigo) via des variables CSS
|--------------------------------------------------------------------------
| Un composant reçoit theme="green" et pose ce style sur son conteneur.
| Les classes utilisent ensuite les variables, par exemple :
|   bg-(--c-50)  text-(--c-600)  border-(--c-600)
| Une seule mise en page sert ainsi aux trois cycles.
*/

const SHADES = [50, 100, 200, 500, 600, 700, 800, 900];

export function themeStyle(name = "blue") {
    const style = { "--accent": `var(--color-${name}-500)` };

    SHADES.forEach((shade) => {
        style[`--c-${shade}`] = `var(--color-${name}-${shade})`;
    });

    return style;
}
