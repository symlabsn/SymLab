// Aucun secret dans le code envoyé au navigateur. Tout ce qui est sous src/ peut finir
// dans les fichiers JavaScript publics, et le dépôt lui-même est public : un mot de passe,
// une clé d'API ou un jeton écrit ici n'est pas une protection. Les secrets vivront côté
// serveur, dans les variables d'environnement (docs/QUALITE_ET_DEPLOIEMENT.md, § 3).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const ROOT = fileURLToPath(new URL('../..', import.meta.url));
const SRC = path.join(ROOT, 'src');

function sourceFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return sourceFiles(full);
    return /\.(m?js|jsx|ts|tsx)$/.test(entry.name) ? [full] : [];
  });
}

// Une affectation d'une chaîne non vide à un nom qui désigne un secret :
// ADMIN_PASSWORD = '…', motDePasse: "…", apiKey = `…`, SECRET_TOKEN = '…'.
const SECRET_ASSIGNMENT =
  /\b\w*(password|passwd|mot_?de_?passe|secret|api_?key|access_?token|private_?key)\w*\s*[:=]\s*(['"`])(?!\2)[^'"`\n]{4,}\2/i;

// Comparaison directe d'une saisie à une chaîne écrite en dur : if (password === '…').
const HARDCODED_COMPARISON = /\b\w*(password|motdepasse|code)\w*\s*===?\s*(['"`])[^'"`\n]{4,}\2/i;

describe('aucun secret dans le code envoyé au navigateur', () => {
  const files = sourceFiles(SRC);

  it('trouve les fichiers à vérifier', () => {
    expect(files.length).toBeGreaterThan(100);
  });

  it('aucun mot de passe, clé ou jeton écrit en dur dans src/', () => {
    const found = [];
    for (const file of files) {
      const lines = fs.readFileSync(file, 'utf8').split('\n');
      lines.forEach((line, i) => {
        if (SECRET_ASSIGNMENT.test(line) || HARDCODED_COMPARISON.test(line)) {
          found.push(`${path.relative(ROOT, file)}:${i + 1}: ${line.trim().slice(0, 100)}`);
        }
      });
    }
    expect(found, 'secrets écrits dans le code').toEqual([]);
  });
});
