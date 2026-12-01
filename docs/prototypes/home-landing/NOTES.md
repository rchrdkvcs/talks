# Prototype : landing page archive

Question explorée : quelle landing page, simple et sans catégories, présente les talks par date dans l'identité des slides ?

Premier tour, trois pistes « archive » : registre tabulaire, chronologie par année, notices bibliographiques. La **chronologie** a été retenue, puis déclinée dans la Presentation Identity (papier, galets ASCII, DM Sans) en trois placements de la texture :

- **A · Coin** : galets fixés en haut à droite derrière la page.
- **B · Marge** : texture limitée à la colonne des années.
- **C · Couverture** : premier écran façon slide de couverture, archive sur papier nu en dessous.

## Verdict

La variante **C · Couverture** est retenue et intégrée dans `scripts/talk-manager/web-index.ts`.
Les variantes complètes restent sur la branche `prototype/home-landing` (`pnpm prototype:home`).
