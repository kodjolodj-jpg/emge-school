"""
Réapplique au code les textes anglais modifiés dans le document Word.

    python3 scripts/traductions/importer.py document-modifie.docx [--appliquer]

Sans --appliquer, le script affiche seulement les modifications trouvées
(aucun fichier n'est changé). Avec --appliquer, il met à jour :
  - resources/js/i18n/en.json            (textes des pages, identifiants S-)
  - lang/en.json                          (e-mails et messages, identifiants M-)
  - resources/js/data/confidentialite.js (politique de confidentialité, C-)

La correspondance identifiant -> texte vient de docs/traductions/textes.json,
écrit par exporter.cjs en même temps que le document. Une ligne n'est
appliquée que si son texte anglais a changé ; une ligne dont les éléments
variables ({v0}, :name...) ont été perdus ou modifiés est refusée.

Seule la bibliothèque standard de Python est utilisée.
"""

import json
import re
import sys
import zipfile
from pathlib import Path
from xml.etree import ElementTree

ROOT = Path(__file__).resolve().parents[2]
MAPPING = ROOT / "docs/traductions/textes.json"
FILES = {
    "site": ROOT / "resources/js/i18n/en.json",
    "serveur": ROOT / "lang/en.json",
    "confidentialite": ROOT / "resources/js/data/confidentialite.js",
}

W = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"
ID_PATTERN = re.compile(r"^[SMC]-\d{4}$")
PLACEHOLDERS = re.compile(r"\{\w+\}|(?<![\w:]):[a-z_]+\b")


def paragraph_text(paragraph):
    """Texte d'un paragraphe, modifications suivies acceptées (le texte barré est ignoré)."""
    parts = []
    for node in paragraph.iter():
        if node.tag == f"{W}t":
            parts.append(node.text or "")
        elif node.tag == f"{W}tab":
            parts.append(" ")
        elif node.tag in (f"{W}br", f"{W}cr"):
            parts.append("\n")
    return "".join(parts)


def cell_text(cell):
    lines = [paragraph_text(p) for p in cell.findall(f"{W}p")]
    return "\n".join(lines)


def read_rows(docx_path):
    """Lignes (identifiant, texte anglais) de tous les tableaux du document."""
    with zipfile.ZipFile(docx_path) as archive:
        root = ElementTree.fromstring(archive.read("word/document.xml"))

    rows = []
    for row in root.iter(f"{W}tr"):
        cells = row.findall(f"{W}tc")
        if len(cells) < 3:
            continue
        identifier = cell_text(cells[0]).strip()
        if ID_PATTERN.match(identifier):
            rows.append((identifier, cell_text(cells[2])))
    return rows


def normalize(text, original):
    """Nettoie la saisie Word : espaces superflus, lignes vides, retours à la ligne inattendus."""
    text = text.replace("\u00a0", " ") if "\u00a0" not in original else text
    lines = [line.strip() for line in text.split("\n")]
    lines = [line for line in lines if line] or [""]
    separator = "\n" if "\n" in original else " "
    return re.sub(r"[ \t]+", " ", separator.join(lines)).strip()


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    apply = "--appliquer" in sys.argv
    if len(args) != 1:
        print(__doc__)
        sys.exit(1)

    mapping = json.loads(MAPPING.read_text(encoding="utf-8"))
    rows = read_rows(args[0])

    seen = {identifier for identifier, _ in rows}
    missing = sorted(set(mapping) - seen)
    unknown = sorted(seen - set(mapping))

    changes, refused = [], []
    for identifier, raw in rows:
        entry = mapping.get(identifier)
        if not entry:
            continue
        new = normalize(raw, entry["en"])
        if new == entry["en"]:
            continue
        if not new:
            refused.append((identifier, "texte vide"))
            continue
        before = sorted(PLACEHOLDERS.findall(entry["en"]))
        after = sorted(PLACEHOLDERS.findall(new))
        if before != after:
            refused.append((identifier, f"éléments variables attendus {before}, trouvés {after}"))
            continue
        changes.append((identifier, entry, new))

    print(f"{len(rows)} lignes lues, {len(changes)} texte(s) modifié(s).")
    for identifier, entry, new in changes:
        print(f"\n{identifier}\n  avant : {entry['en']}\n  après : {new}")
    for identifier, reason in refused:
        print(f"\nREFUSÉ {identifier} : {reason}")
    if missing:
        print(f"\nAttention : {len(missing)} identifiant(s) absent(s) du document (lignes supprimées ?) : {', '.join(missing[:20])}")
    if unknown:
        print(f"\nAttention : identifiant(s) inconnu(s), ignoré(s) : {', '.join(unknown[:20])}")

    if not apply or not changes:
        if changes:
            print("\nAucun fichier modifié. Relancez avec --appliquer pour enregistrer ces changements.")
        return

    dictionaries = {name: json.loads(FILES[name].read_text(encoding="utf-8")) for name in ("site", "serveur")}
    privacy = FILES["confidentialite"].read_text(encoding="utf-8")

    for identifier, entry, new in changes:
        if entry["source"] in dictionaries:
            dictionaries[entry["source"]][entry["key"]] = new
        else:
            start = privacy.index("const ENGLISH = [")
            end = privacy.index("const FRENCH = [")
            block = privacy[start:end]
            old_literal = json.dumps(entry["en"], ensure_ascii=False)
            if block.count(old_literal) != 1:
                print(f"REFUSÉ {identifier} : texte d'origine introuvable dans la politique (déjà modifié dans le code ?)")
                continue
            block = block.replace(old_literal, json.dumps(new, ensure_ascii=False))
            privacy = privacy[:start] + block + privacy[end:]
        entry["en"] = new

    for name, data in dictionaries.items():
        FILES[name].write_text(json.dumps(data, ensure_ascii=False, indent=4) + "\n", encoding="utf-8")
    FILES["confidentialite"].write_text(privacy, encoding="utf-8")
    MAPPING.write_text(json.dumps(mapping, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"\n{len(changes)} texte(s) appliqué(s). Pensez à lancer  npm run build  pour les voir sur le site.")


if __name__ == "__main__":
    main()
