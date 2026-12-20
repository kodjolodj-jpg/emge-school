# Textes anglais du site

`textes-anglais-du-site.docx` réunit tous les textes de la version anglaise du site,
classés par partie du site, pour que l'école puisse les relire et les modifier dans Word.
`textes.json` fait le lien entre la référence de chaque ligne du document (S-0001…)
et l'endroit du code où se trouve le texte. Les deux fichiers vont ensemble.

## Réappliquer un document modifié

```bash
python3 scripts/traductions/importer.py chemin/vers/document-modifie.docx
python3 scripts/traductions/importer.py chemin/vers/document-modifie.docx --appliquer
npm run build
```

La première commande montre seulement les changements trouvés. La seconde les écrit dans :

| Référence | Fichier modifié | Contenu |
|---|---|---|
| S- | `resources/js/i18n/en.json` | textes des pages |
| C- | `resources/js/data/confidentialite.js` | politique de confidentialité |
| M- | `lang/en.json` | e-mails et messages du serveur |

Seules les lignes dont le texte anglais a changé sont appliquées. Une ligne qui perd ou
modifie un élément variable (`{v0}`, `{school}`, `:reference`…) est refusée et signalée.
Le suivi des modifications de Word est pris en compte (le texte barré est ignoré).

## Regénérer le document

À refaire après tout changement de texte dans le code, pour que le document et
`textes.json` restent à jour :

```bash
npm install --no-save docx
node scripts/traductions/exporter.cjs
```

Un document déjà envoyé à l'école reste utilisable tant que `textes.json` n'a pas été
regénéré : en cas de doute, importer d'abord le document de l'école, puis regénérer.
