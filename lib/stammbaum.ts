export type NodeType = 'strain' | 'intermediate' | 'hub' | 'landrace' | 'ruderalis'

export interface TreeNode {
  id: string
  label: string
  sublabel?: string
  type: NodeType
  slug?: string // for SA strains → /strains/[slug]
  uncertain?: boolean
  tier?: 'public' | 'member'
  x: number
  y: number
}

export interface TreeEdge {
  from: string // child
  to: string // parent
  uncertain?: boolean
}

// Canvas: 5400 × 960 px
// Layers: y=80 (SA strains), y=300 (parents), y=520 (hubs/grandparents), y=720 (landraces)
// SA strains ordered by genetic family:
// Group A (GG/Zkittlez): gorilla-skittlez
// Group B (Sherbet/Cookie): rainbow-sherbet, permanent-marker, jealousy, gelato, lemon-cherry-gelato, cereal-milk, mendo-juice
// Group C (OG/Kush): girl-scout-cookies, la-kush-cake
// Group D (Haze/Sativa): amnesia, super-silver-haze, strawberry-haze
// Group E (Indica classics): blueberry, skunk-1, blue-cheese, bubblegum

export const nodes: TreeNode[] = [
  // ── Layer 0 — SA Strains (y=80) — tier:member (SA proprietary named autos) ──
  { id: 'gorilla-skittlez', label: 'Gorilla Skittlez', sublabel: 'Auto', type: 'strain', slug: 'gorilla-skittlez', tier: 'member', x: 120, y: 80 },
  { id: 'rainbow-sherbet',  label: 'Rainbow Sherbet',  sublabel: 'Auto', type: 'strain', slug: 'rainbow-sherbet',  tier: 'member', uncertain: true,  x: 420, y: 80 },
  { id: 'permanent-marker', label: 'Permanent Marker', sublabel: 'Auto', type: 'strain', slug: 'permanent-marker', tier: 'member', x: 740, y: 80 },
  { id: 'jealousy',         label: 'Jealousy',         sublabel: 'Auto', type: 'strain', slug: 'jealousy',         tier: 'member', x: 1060, y: 80 },
  { id: 'gelato',           label: 'Gelato',           sublabel: 'Auto', type: 'strain', slug: 'gelato',           tier: 'member', x: 1360, y: 80 },
  { id: 'lemon-cherry-gelato', label: 'Lemon Cherry',  sublabel: 'Gelato Auto', type: 'strain', slug: 'lemon-cherry-gelato', tier: 'member', uncertain: true, x: 1660, y: 80 },
  { id: 'cereal-milk',      label: 'Cereal Milk',      sublabel: 'Auto', type: 'strain', slug: 'cereal-milk',      tier: 'member', x: 1980, y: 80 },
  { id: 'mendo-juice',      label: 'Mendo Juice',      sublabel: 'Auto', type: 'strain', slug: 'mendo-juice',      tier: 'member', uncertain: true,  x: 2300, y: 80 },
  { id: 'girl-scout-cookies', label: 'Girl Scout',     sublabel: 'Cookies Auto', type: 'strain', slug: 'girl-scout-cookies', tier: 'member', x: 2640, y: 80 },
  { id: 'la-kush-cake',     label: 'LA Kush Cake',     sublabel: 'Auto', type: 'strain', slug: 'la-kush-cake',     tier: 'member', x: 2960, y: 80 },
  { id: 'amnesia',          label: 'Amnesia',          sublabel: 'Auto', type: 'strain', slug: 'amnesia',          tier: 'member', x: 3280, y: 80 },
  { id: 'super-silver-haze', label: 'Super Silver',   sublabel: 'Haze Auto', type: 'strain', slug: 'super-silver-haze', tier: 'member', x: 3600, y: 80 },
  { id: 'strawberry-haze',  label: 'Strawberry Haze', sublabel: 'Auto', type: 'strain', slug: 'strawberry-haze',  tier: 'member', uncertain: true,  x: 3900, y: 80 },
  { id: 'blueberry',        label: 'Blueberry',        sublabel: 'Auto', type: 'strain', slug: 'blueberry',        tier: 'member', x: 4200, y: 80 },
  { id: 'skunk-1',          label: 'Skunk #1',         sublabel: 'Auto', type: 'strain', slug: 'skunk-1',          tier: 'member', x: 4500, y: 80 },
  { id: 'blue-cheese',      label: 'Blue Cheese',      sublabel: 'Auto', type: 'strain', slug: 'blue-cheese',      tier: 'member', x: 4800, y: 80 },
  { id: 'bubblegum',        label: 'Bubblegum',        sublabel: 'Auto', type: 'strain', slug: 'bubblegum',        tier: 'member', uncertain: true,  x: 5100, y: 80 },

  // ── Layer 1 — Direct Parents / Key Intermediates (y=300) ─────
  { id: 'gg4',            label: 'Gorilla Glue #4',  type: 'intermediate', x: 70,   y: 300 },
  { id: 'zkittlez',       label: 'Zkittlez',          type: 'intermediate', x: 220,  y: 300 },
  { id: 'rainbow-kush',   label: 'Rainbow Kush',      type: 'intermediate', uncertain: true, x: 450, y: 300 },
  { id: 'sunset-sherbet', label: 'Sunset Sherbet',    type: 'hub',          x: 950,  y: 300 },
  { id: 'biscotti',       label: 'Biscotti',          type: 'intermediate', x: 680,  y: 300 },
  { id: 'sherb-bx',       label: 'Sherb BX',          type: 'intermediate', x: 790,  y: 300 },
  { id: 'jealousy-orig',  label: 'Jealousy',          sublabel: '(Original)', type: 'intermediate', x: 880, y: 300 },
  { id: 'sherbert-bx1',   label: 'Sherbert Bx1',     type: 'intermediate', x: 1010, y: 300 },
  { id: 'gelato-41',      label: 'Gelato 41',         type: 'intermediate', x: 1130, y: 300 },
  { id: 'thin-mint-gsc',  label: 'Thin Mint GSC',    sublabel: '(GSC Pheno)', type: 'intermediate', x: 1340, y: 300 },
  { id: 'y-life',         label: 'Y Life',            sublabel: 'GSC × Cherry Pie', type: 'intermediate', x: 1940, y: 300 },
  { id: 'snowman',        label: 'Snowman',           sublabel: 'GSC Sativa Pheno', type: 'intermediate', x: 2080, y: 300 },
  { id: 'mendo-breath',   label: 'Mendo Breath',     type: 'intermediate', uncertain: true, x: 2250, y: 300 },
  { id: 'tropicana-cookies', label: 'Tropicana',     sublabel: 'Cookies', type: 'intermediate', uncertain: true, x: 2390, y: 300 },
  { id: 'og-kush',        label: 'OG Kush',           type: 'hub',          x: 2640, y: 300 },
  { id: 'durban-f1',      label: 'Durban Poison',    sublabel: '(F1)', type: 'intermediate', x: 2800, y: 300 },
  { id: 'wedding-cake',   label: 'Wedding Cake',      type: 'intermediate', x: 2920, y: 300 },
  { id: 'kush-mints',     label: 'Kush Mints',        type: 'intermediate', x: 3070, y: 300 },
  { id: 'amnesia-haze',   label: 'Amnesia Haze',      type: 'intermediate', x: 3280, y: 300 },
  { id: 'skunk-1-parent', label: 'Skunk #1',          type: 'hub',          x: 3560, y: 300 },
  { id: 'northern-lights', label: 'Northern Lights', type: 'intermediate', x: 3720, y: 300 },
  { id: 'haze',           label: 'Haze',              type: 'hub',          x: 3900, y: 300 },
  { id: 'swiss-sativa',   label: 'Swiss Sativa',     type: 'intermediate', uncertain: true, x: 4060, y: 300 },
  { id: 'dj-blueberry',   label: 'DJ Short',          sublabel: 'Blueberry', type: 'hub', x: 4380, y: 300 },
  { id: 'uk-cheese',      label: 'UK Cheese',         sublabel: '(Exodus)', type: 'intermediate', x: 4920, y: 300 },
  { id: 'indiana-bg',     label: 'Indiana',           sublabel: 'Bubblegum', type: 'intermediate', uncertain: true, x: 5120, y: 300 },
  { id: 'ruderalis',      label: 'Ruderalis',         sublabel: 'Auto-Gen', type: 'ruderalis', x: 2660, y: 860 },

  // ── Layer 2 — Grandparents / Genetic Hubs (y=520) ────────────
  { id: 'gsc',            label: 'Girl Scout Cookies', sublabel: 'GSC ★ Ancestor of 7', type: 'hub', x: 1580, y: 520 },
  { id: 'pink-panties',   label: 'Pink Panties',      type: 'landrace',     x: 820,  y: 520 },
  { id: 'grape-ape',      label: 'Grape Ape',         type: 'landrace',     x: 100,  y: 520 },
  { id: 'grapefruit',     label: 'Grapefruit',        type: 'landrace',     x: 240,  y: 520 },
  { id: 'gelato-25',      label: 'Gelato 25',         type: 'intermediate', x: 640,  y: 520 },
  { id: 'sour-fl-og',     label: 'Sour Florida OG',  type: 'intermediate', x: 760,  y: 520 },
  { id: 'cherry-pie',     label: 'Cherry Pie',        type: 'intermediate', x: 1900, y: 520 },
  { id: 'ogkb',           label: 'OGKB',             sublabel: 'OG Kush Breath', type: 'intermediate', uncertain: true, x: 2200, y: 520 },
  { id: 'mendo-montage',  label: 'Mendo Montage',    type: 'intermediate', uncertain: true, x: 2340, y: 520 },
  { id: 'tangie',         label: 'Tangie',            type: 'intermediate', x: 2480, y: 520 },
  { id: 'chemdawg',       label: 'Chemdawg',          type: 'landrace',     x: 2580, y: 520 },
  { id: 'hindu-kush-lt',  label: 'Hindu Kush',        sublabel: '× Lemon Thai', type: 'landrace', x: 2720, y: 520 },
  { id: 'triangle-kush',  label: 'Triangle Kush',    type: 'intermediate', x: 2880, y: 520 },
  { id: 'animal-mints',   label: 'Animal Mints',     type: 'intermediate', x: 3010, y: 520 },
  { id: 'bubba-kush',     label: 'Bubba Kush',       type: 'intermediate', x: 3150, y: 520 },
  { id: 'afghani',        label: 'Afghani',           sublabel: '★ Ancestor of 6', type: 'hub', x: 3720, y: 520 },
  { id: 'thai',           label: 'Thai',              type: 'landrace',     x: 4000, y: 520 },

  // ── Layer 3 — Root Landraces (y=720) ─────────────────────────
  { id: 'afghani-root',   label: 'Afghani', sublabel: 'Landrace • Afghanistan', type: 'landrace', x: 3400, y: 720 },
  { id: 'thai-root',      label: 'Thai',    sublabel: 'Landrace • Thailand',    type: 'landrace', x: 3800, y: 720 },
  { id: 'haze-root',      label: 'Haze Original', sublabel: 'Santa Cruz 1960er', type: 'landrace', x: 4200, y: 720 },
  { id: 'durban-root',    label: 'Durban Poison', sublabel: 'Landrace • Südafrika', type: 'landrace', x: 2600, y: 720 },
  { id: 'colombian-gold', label: 'Colombian Gold', sublabel: 'Landrace • Kolumbien', type: 'landrace', x: 4600, y: 720 },
  { id: 'acapulco-gold',  label: 'Acapulco Gold', sublabel: 'Landrace • Mexiko', type: 'landrace', x: 4960, y: 720 },
  { id: 'purple-thai',    label: 'Purple Thai',   sublabel: 'Landrace • Thailand', type: 'landrace', x: 4500, y: 720 },
]

export const edges: TreeEdge[] = [
  // ── SA Strains → Layer 1 parents ─────────────────────────────
  { from: 'gorilla-skittlez', to: 'gg4' },
  { from: 'gorilla-skittlez', to: 'zkittlez' },
  { from: 'gorilla-skittlez', to: 'ruderalis' },
  { from: 'rainbow-sherbet',  to: 'sunset-sherbet', uncertain: true },
  { from: 'rainbow-sherbet',  to: 'rainbow-kush',   uncertain: true },
  { from: 'rainbow-sherbet',  to: 'ruderalis' },
  { from: 'permanent-marker', to: 'biscotti' },
  { from: 'permanent-marker', to: 'sherb-bx' },
  { from: 'permanent-marker', to: 'jealousy-orig' },
  { from: 'permanent-marker', to: 'ruderalis' },
  { from: 'jealousy',         to: 'sherbert-bx1' },
  { from: 'jealousy',         to: 'gelato-41' },
  { from: 'jealousy',         to: 'ruderalis' },
  { from: 'gelato',           to: 'sunset-sherbet' },
  { from: 'gelato',           to: 'thin-mint-gsc' },
  { from: 'gelato',           to: 'ruderalis' },
  { from: 'lemon-cherry-gelato', to: 'sunset-sherbet', uncertain: true },
  { from: 'lemon-cherry-gelato', to: 'gsc',            uncertain: true },
  { from: 'lemon-cherry-gelato', to: 'ruderalis' },
  { from: 'cereal-milk',      to: 'y-life' },
  { from: 'cereal-milk',      to: 'snowman' },
  { from: 'cereal-milk',      to: 'ruderalis' },
  { from: 'mendo-juice',      to: 'mendo-breath',      uncertain: true },
  { from: 'mendo-juice',      to: 'tropicana-cookies', uncertain: true },
  { from: 'mendo-juice',      to: 'ruderalis' },
  { from: 'girl-scout-cookies', to: 'og-kush' },
  { from: 'girl-scout-cookies', to: 'durban-f1' },
  { from: 'girl-scout-cookies', to: 'ruderalis' },
  { from: 'la-kush-cake',     to: 'wedding-cake' },
  { from: 'la-kush-cake',     to: 'kush-mints' },
  { from: 'la-kush-cake',     to: 'ruderalis' },
  { from: 'amnesia',          to: 'amnesia-haze' },
  { from: 'amnesia',          to: 'ruderalis' },
  { from: 'super-silver-haze', to: 'skunk-1-parent' },
  { from: 'super-silver-haze', to: 'northern-lights' },
  { from: 'super-silver-haze', to: 'haze' },
  { from: 'super-silver-haze', to: 'ruderalis' },
  { from: 'strawberry-haze',  to: 'northern-lights',   uncertain: true },
  { from: 'strawberry-haze',  to: 'haze',               uncertain: true },
  { from: 'strawberry-haze',  to: 'swiss-sativa',       uncertain: true },
  { from: 'strawberry-haze',  to: 'ruderalis' },
  { from: 'blueberry',        to: 'dj-blueberry' },
  { from: 'blueberry',        to: 'ruderalis' },
  { from: 'skunk-1',          to: 'skunk-1-parent' },
  { from: 'skunk-1',          to: 'ruderalis' },
  { from: 'blue-cheese',      to: 'dj-blueberry' },
  { from: 'blue-cheese',      to: 'uk-cheese' },
  { from: 'blue-cheese',      to: 'ruderalis' },
  { from: 'bubblegum',        to: 'indiana-bg',          uncertain: true },
  { from: 'bubblegum',        to: 'ruderalis' },

  // ── Layer 1 → Layer 2 parents ─────────────────────────────────
  { from: 'gg4',            to: 'chemdawg' },     // GG4 ← Chem's Sister (=Chemdawg family)
  { from: 'zkittlez',       to: 'grape-ape' },
  { from: 'zkittlez',       to: 'grapefruit' },
  { from: 'sunset-sherbet', to: 'gsc' },
  { from: 'sunset-sherbet', to: 'pink-panties' },
  { from: 'biscotti',       to: 'gelato-25' },
  { from: 'biscotti',       to: 'sour-fl-og' },
  { from: 'sherb-bx',       to: 'sunset-sherbet' }, // Sherb BX = Sherbet backcross
  { from: 'jealousy-orig',  to: 'sherbert-bx1' },
  { from: 'jealousy-orig',  to: 'gelato-41' },
  { from: 'sherbert-bx1',   to: 'sunset-sherbet' },  // Sherbert Bx1 ≈ Sherbet
  { from: 'gelato-41',      to: 'sunset-sherbet' },
  { from: 'gelato-41',      to: 'gsc' },           // Gelato 41 = Sunset Sherbet × Thin Mint GSC
  { from: 'thin-mint-gsc',  to: 'gsc' },           // Thin Mint GSC is a GSC pheno
  { from: 'y-life',         to: 'gsc' },
  { from: 'y-life',         to: 'cherry-pie' },
  { from: 'snowman',        to: 'gsc' },            // Snowman = GSC sativa pheno
  { from: 'mendo-breath',   to: 'ogkb',             uncertain: true },
  { from: 'mendo-breath',   to: 'mendo-montage',    uncertain: true },
  { from: 'tropicana-cookies', to: 'gsc',           uncertain: true },
  { from: 'tropicana-cookies', to: 'tangie',        uncertain: true },
  { from: 'og-kush',        to: 'chemdawg' },
  { from: 'og-kush',        to: 'hindu-kush-lt' },
  { from: 'durban-f1',      to: 'durban-root' },
  { from: 'wedding-cake',   to: 'triangle-kush' },
  { from: 'wedding-cake',   to: 'animal-mints' },
  { from: 'kush-mints',     to: 'animal-mints' },
  { from: 'kush-mints',     to: 'bubba-kush' },
  { from: 'amnesia-haze',   to: 'haze' },
  { from: 'amnesia-haze',   to: 'afghani' },
  { from: 'skunk-1-parent', to: 'afghani' },
  { from: 'northern-lights', to: 'afghani' },
  { from: 'northern-lights', to: 'thai' },
  { from: 'haze',           to: 'haze-root' },
  { from: 'dj-blueberry',   to: 'afghani' },
  { from: 'dj-blueberry',   to: 'thai' },
  { from: 'dj-blueberry',   to: 'purple-thai' },
  { from: 'uk-cheese',      to: 'skunk-1-parent' }, // UK Cheese = Skunk #1 phenotype

  // ── Layer 2 → Layer 3 roots ───────────────────────────────────
  { from: 'gsc',     to: 'og-kush' },               // GSC = OG Kush × Durban
  { from: 'gsc',     to: 'durban-root' },
  { from: 'afghani', to: 'afghani-root' },
  { from: 'thai',    to: 'thai-root' },
  { from: 'chemdawg', to: 'afghani-root' },
  { from: 'skunk-1-parent', to: 'colombian-gold' },
  { from: 'skunk-1-parent', to: 'acapulco-gold' },
  { from: 'skunk-1-parent', to: 'afghani-root' },
  { from: 'purple-thai', to: 'thai-root' },
  { from: 'gelato-25',   to: 'gsc' },               // Gelato 25 = Cookies lineage (GSC-derived)
]

// Hub summaries for the Hub Cards section
export const hubSummaries = [
  {
    id: 'gsc',
    label: 'Girl Scout Cookies',
    emoji: '🍪',
    color: '#E0B23A',
    desc: 'OG Kush × F1 Durban Poison, Großvater der modernen Cookie-Genetik',
    strains: ['gelato', 'permanent-marker', 'lemon-cherry-gelato', 'cereal-milk', 'mendo-juice', 'jealousy', 'rainbow-sherbet'],
    strainLabels: ['Gelato Auto', 'Permanent Marker Auto', 'Lemon Cherry Gelato', 'Cereal Milk Auto', 'Mendo Juice Auto', 'Jealousy Auto', 'Rainbow Sherbet Auto'],
  },
  {
    id: 'afghani',
    label: 'Afghani',
    emoji: '🏔️',
    color: '#8b7355',
    desc: 'Landrace aus Afghanistan, Indica-Ur-Linie in 6 Straight Autos Stämmen',
    strains: ['amnesia', 'super-silver-haze', 'blueberry', 'skunk-1', 'blue-cheese', 'strawberry-haze'],
    strainLabels: ['Amnesia Auto', 'Super Silver Haze Auto', 'Blueberry Auto', 'Skunk #1 Auto', 'Blue Cheese Auto', 'Strawberry Haze Auto'],
  },
  {
    id: 'og-kush',
    label: 'OG Kush',
    emoji: '⛽',
    color: '#6366f1',
    desc: 'Chemdawg × Hindu Kush × Lemon Thai, Fundament des modernen Indoors',
    strains: ['girl-scout-cookies', 'gelato', 'permanent-marker', 'lemon-cherry-gelato', 'jealousy', 'la-kush-cake'],
    strainLabels: ['GSC Auto', 'Gelato Auto', 'Permanent Marker Auto', 'LCG Auto', 'Jealousy Auto', 'LA Kush Cake Auto'],
  },
  {
    id: 'haze',
    label: 'Haze',
    emoji: '☀️',
    color: '#f59e0b',
    desc: 'Santa Cruz 1960er, Sativa-Urquelle dreier Hazes im Sortiment',
    strains: ['amnesia', 'super-silver-haze', 'strawberry-haze'],
    strainLabels: ['Amnesia Auto', 'Super Silver Haze Auto', 'Strawberry Haze Auto'],
  },
  {
    id: 'skunk-1',
    label: 'Skunk #1',
    emoji: '🦨',
    color: '#22c55e',
    desc: 'Sacred Seed Co. 1970er, Blaupause stabiler Hybridgenetik',
    strains: ['skunk-1', 'super-silver-haze', 'blue-cheese'],
    strainLabels: ['Skunk #1 Auto', 'Super Silver Haze Auto', 'Blue Cheese Auto'],
  },
  {
    id: 'sunset-sherbet',
    label: 'Sunset Sherbet',
    emoji: '🍦',
    color: '#ec4899',
    desc: 'GSC × Pink Panties (Mr. Sherbinski), Dessert-Mutter des Sortiments',
    strains: ['rainbow-sherbet', 'permanent-marker', 'jealousy', 'gelato', 'lemon-cherry-gelato'],
    strainLabels: ['Rainbow Sherbet Auto', 'Permanent Marker Auto', 'Jealousy Auto', 'Gelato Auto', 'LCG Auto'],
  },
]
