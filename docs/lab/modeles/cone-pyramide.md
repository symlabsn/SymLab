# Cônes et pyramides : la fabrique de bougies (Maths 3e, G4)

- Moteur `cone-pyramide` 1.0.0 : `src/lab-engine/models/bougies/` ; expérience `bougies-3e` ; vues `src/lab-engine/web/bougies/`. Le widget de cours `cone-pyramide` utilise les mêmes calculs.
- Question de départ : combien de cire, combien d'emballage, et que reste-t-il quand on coupe la pointe ?

## Modèle

| Grandeur | Cône (r, h) | Pyramide régulière (n côtés de longueur c, h) |
| --- | --- | --- |
| Longueur latérale | g = √(r² + h²) | a = √(ρ² + h²), ρ = c ÷ (2 tan(180°/n)) |
| Aire latérale | π r g | n c a ÷ 2 |
| Volume | π r² h ÷ 3 | aire de la base × h ÷ 3 |
| Patron | secteur d'angle 360° r ÷ g et disque | base et n triangles isocèles |
| Section au rapport k | volumes k³ V et (1 − k³) V | idem |

En 3D, l'emballage du cône se déplie sans se déformer : la surface intermédiaire est celle d'un cône plus ouvert, de même
génératrice, dont l'angle au sommet augmente jusqu'au plan. Les niveaux de cire suivent le volume (racine cubique dans le moule pointu).

## Limites

Épaisseur des moules, mèche et retrait de la cire négligés ; réponses acceptées à 0,4 % près.
