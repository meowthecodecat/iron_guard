export const WORKOUT_DAYS = [
  {
    key: 'monday',
    label: 'LUN',
    title: 'Push + Core',
    tags: ['Épaules', 'Triceps', 'Abdos'],
    accent: '#ff4d1c',
    warmup: '5 min shadow boxing léger + mobilité épaule',
    boxingTip:
      'Les pikes push-up et le hollow body recrutent exactement ce qui propulse le jab et le cross — épaule + gainage intermédiaire.',
    exercises: [
      {
        name: 'Dips (barres)',
        sets: '4 × 10-12',
        note: 'Corps droit, descente lente 3s, focus triceps/pecs bas',
      },
      {
        name: 'Pike push-up',
        sets: '4 × 10',
        note: 'Hanches hautes, descente vers le sol — charge les épaules comme un OHP',
      },
      {
        name: 'Dips isométrie basse',
        sets: '3 × 20s',
        note: 'Position 90° maintenue, brûle le deltoïde antérieur',
      },
      {
        name: 'Decline push-up',
        sets: '3 × 15',
        note: 'Pieds surélevés, pousse le haut du pec',
      },
      {
        name: 'Planche',
        sets: '4 × 40s',
        note: "Gainage neutre, jamais les hanches en l'air",
      },
      {
        name: 'Crunch oblique',
        sets: '3 × 20 / côté',
        note: 'Lent et contrôlé, rotation réelle pas juste les coudes',
      },
      {
        name: 'Hollow body hold',
        sets: '3 × 30s',
        note: 'Position clé en boxe pour la tension abdo permanente',
      },
    ],
  },
  {
    key: 'tuesday',
    label: 'MAR',
    title: 'Cardio Boxe',
    tags: ['Cardio', 'Coordination', 'Agilité'],
    accent: '#ffd93d',
    warmup: '3 min jumping jacks + skipping simulé',
    boxingTip:
      "Le shadow boxing en rounds avec repos court reproduit la structure d'un vrai entraînement. Soigne les pieds et les angles, pas juste les mains.",
    exercises: [
      {
        name: 'Shadow boxing',
        sets: '5 × 2 min (1 min repos)',
        note: 'Vrais combos, déplacements, esquives',
      },
      {
        name: 'Burpees',
        sets: '4 × 10',
        note: 'Transition rapide sol-debout, simule se relever en combat',
      },
      {
        name: 'Mountain climbers',
        sets: '4 × 20 rep',
        note: 'Rythme soutenu, gainage ventral pendant le mouvement',
      },
      {
        name: 'Jumping jacks',
        sets: '3 × 1 min',
        note: 'Cardio pur, mobilise les hanches',
      },
      {
        name: 'Squats sautés',
        sets: '3 × 12',
        note: 'Puissance jambes, base du déplacement et des coups',
      },
      {
        name: 'Crunchs rapides',
        sets: '3 × 25',
        note: "Vitesse + endurance abdo, simule la contraction à l'impact",
      },
    ],
  },
  {
    key: 'wednesday',
    label: 'MER',
    title: 'Pull Sim + Core',
    tags: ['Biceps', 'Dorsaux', 'Abdos profonds'],
    accent: '#4dff91',
    warmup: '5 min mobilité omoplate + cercles de bras',
    boxingTip:
      "Sans traction, l'Australian pull-up sur table compense. Investis dans une barre d'encadrement (< 20€) dès que possible.",
    exercises: [
      {
        name: 'Australian pull-up',
        sets: '4 × 10-15',
        note: 'Corps droit, tire la poitrine vers la surface',
      },
      {
        name: 'Isométrie dips haut',
        sets: '4 × 20s',
        note: 'Bras quasi tendus, dorsaux serrés, active le grand dorsal',
      },
      {
        name: 'Archer push-up',
        sets: '3 × 8 / côté',
        note: "Charge unilatérale, coiffe des rotateurs, essentiel pour l'épaule",
      },
      {
        name: 'L-sit au sol',
        sets: '3 × 15s',
        note: 'Jambes pliées, psoas + abdos profonds + stabilisateurs',
      },
      {
        name: 'Dead bug',
        sets: '3 × 10 / côté',
        note: 'Anti-rotation lombaire, protège le dos sur les crochets',
      },
      {
        name: 'Leg raise',
        sets: '4 × 12',
        note: 'Appui sur barres ou au sol, fléchisseurs + bas abdos',
      },
    ],
  },
  {
    key: 'thursday',
    label: 'JEU',
    title: 'Épaules Force',
    tags: ['Deltoïdes', 'Coiffe', 'Gainage'],
    accent: '#4d9fff',
    warmup: "Cercles d'épaule + mobilité au sol",
    boxingTip:
      "En boxe l'épaule encaisse énormément. Les HSPU assistés sont l'exercice au poids de corps le plus transférable pour la puissance de frappe.",
    exercises: [
      {
        name: 'Handstand push-up (mur)',
        sets: '4 × 5-8',
        note: 'Tête vers le sol, prise large, progresser sur l’amplitude',
      },
      {
        name: 'Dips tempo lent',
        sets: '4 × 8',
        note: '4-1-2 : 4s descente, 1s bas, 2s montée',
      },
      {
        name: 'Pike push-up surélevé',
        sets: '3 × 8',
        note: 'Variante plus chargée que lundi, hanches encore plus hautes',
      },
      {
        name: 'Planche sur barres',
        sets: '4 × 40s',
        note: 'Mains sur barres de dips, instabilité qui recrute les stabilisateurs',
      },
      {
        name: 'Side plank',
        sets: '3 × 35s / côté',
        note: 'Fessiers + obliques, chaîne latérale pour les esquives',
      },
      {
        name: 'V-up',
        sets: '3 × 10',
        note: 'Abdos + fléchisseurs, mouvement explosif',
      },
    ],
  },
  {
    key: 'friday',
    label: 'VEN',
    title: 'Full Body Boxe',
    tags: ['Puissance', 'Explosivité', 'Abdos'],
    accent: '#ff4d7a',
    warmup: '5 min shadow boxing + skipping simulé',
    boxingTip:
      "L'intention est aussi importante que la charge. Sur les dips explosifs et plyo push-ups, pousse avec la volonté de soulever le corps.",
    exercises: [
      {
        name: 'Dips explosifs',
        sets: '4 × 6',
        note: 'Montée contrôlée, intention maximale, recrute les fibres rapides',
      },
      {
        name: 'Plyometric push-up',
        sets: '3 × 8',
        note: 'Mains qui quittent le sol, puissance pectorale et épaule',
      },
      {
        name: 'Squat sauté',
        sets: '4 × 10',
        note: 'Atterrissage silencieux = contrôle excentrique',
      },
      {
        name: 'Shadow boxing combat',
        sets: '4 × 2 min (1 min repos)',
        note: 'Tout dedans : vitesse, combinaisons, défense',
      },
      {
        name: 'Tuck jump',
        sets: '3 × 8',
        note: 'Genoux à la poitrine, explosivité jambes + gainage en l’air',
      },
      {
        name: 'Dragon flag',
        sets: '3 × 5-8',
        note: "Descente lente corps tendu. L'exercice d'abdos le plus exigeant",
      },
    ],
  },
]

