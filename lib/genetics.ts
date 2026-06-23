export interface ElternEntry {
  name: string
  kreuzung?: string
  breeder?: string
  herkunft?: string
  note?: string
}

export interface StrainGenetics {
  slug: string
  eltern: ElternEntry[]
  originStory: string
  dokumentiert: boolean
}

const geneticsData: StrainGenetics[] = [
  {
    slug: 'gorilla-skittlez',
    dokumentiert: true,
    eltern: [
      {
        name: 'Gorilla Glue #4',
        kreuzung: "Chem's Sister × Sour Dubb × Chocolate Diesel",
        breeder: 'GG Strains',
        herkunft: 'USA',
        note: 'Vier Cannabis Cup Siege 2014/2015, Mutter der modernen Kraftgenetiken',
      },
      {
        name: 'Zkittlez Auto',
        kreuzung: 'Grape Ape × Grapefruit (+undiskl. Linie)',
        breeder: 'Terp Hogz / 3rd Gen Family',
        herkunft: 'Nordkalifornien, USA',
        note: 'Emerald Cup Siegerin 2016, berühmt für ihr explosives Fruchtterpen-Profil',
      },
    ],
    originStory:
      'Gorilla Skittlez ist die Begegnung zweier Generationslegenden. Gorilla Glue #4, mehrfacher Cup-Sieger und bis heute einer der harzreichsten Stämme überhaupt, kreuzt sich mit der preisgekrönten Zkittlez. Ihr tropisches Fruchtterpenprofil ist einfach unverkennbar. Das Ergebnis ist eine Indica-dominante Powersorte, die hammernde Potenz mit einer Aromenpalette wie ein exotischer Fruchtmarkt verbindet. Straight Autos hat diese Kreuzung als Autoflower stabilisiert und damit ein schwer zugängliches Topgen für alle Grower verfügbar gemacht.',
  },
  {
    slug: 'rainbow-sherbet',
    dokumentiert: false,
    eltern: [
      {
        name: 'Sunset Sherbet',
        kreuzung: 'Girl Scout Cookies × Pink Panties',
        breeder: 'Mr. Sherbinski',
        herkunft: 'San Francisco Bay Area, USA',
        note: 'Dessert-Terpen-Ikone aus der Cookie-Familie, Mr. Sherbinskis persönliches Werk',
      },
      {
        name: 'Rainbow Kush Auto',
        kreuzung: 'Zuchtbetrieb-interne Auto-Linie',
        note: 'Proprietäre, nicht kommerziell dokumentierte Autoflower-Kreuzung',
      },
    ],
    originStory:
      'Rainbow Sherbet Auto verbindet die cremige Dessert-Genetik von Sunset Sherbet mit einer zuchtinternen Rainbow Kush Autoflower-Linie. Das Profil, vollreife Beerenfrüchte, Sahne und Vanille, ist klar von der Sherbet-Linie geprägt, während die Auto-Eigenschaften aus der proprietären Kush-Linie stammen. Hinweis: Es existieren mehrere kommerziell verfügbare Sorten namens "Rainbow Sherbet" mit verschiedenen Elternlinien. Unsere Auto-Version folgt der eigenständigen Zuchtlinie von Straight Autos.',
  },
  {
    slug: 'permanent-marker',
    dokumentiert: true,
    eltern: [
      {
        name: 'Biscotti',
        kreuzung: 'Gelato 25 × Sour Florida OG',
        breeder: 'Cookies Farms',
        herkunft: 'Los Angeles, USA',
        note: 'Hochkarätige Cookies-Family-Sorte mit komplexem Dessert-Erdöl-Profil',
      },
      {
        name: 'Sherb BX',
        kreuzung: 'Sherbet × Sherbet (Rückkreuzung)',
        herkunft: 'USA',
        note: 'Rückkreuzung zur Intensivierung der Sherbet-Eigenschaften',
      },
      {
        name: 'Jealousy Auto',
        kreuzung: 'Sherbert Bx1 × Gelato 41',
        breeder: 'Seed Junky Genetics',
        herkunft: 'Los Angeles, USA',
        note: 'Leafly Strain of the Year 2022, JBeezy / Seed Junky Signature-Sorte',
      },
    ],
    originStory:
      'Permanent Marker wurde von JBeezy / Seed Junky Genetics entwickelt und 2022 über Doja Pak in Los Angeles veröffentlicht. Im selben Jahr gewann sie den Titel "Leafly Strain of the Year 2023". Die Kreuzung aus Biscotti, Sherb BX und Jealousy erzeugt ein völlig einzigartiges chemisch-süßes Profil: Kraftstoff trifft auf Süßholz und Erdbeere. Für die Autoflower-Version hat Straight Autos die komplexe Dreifach-Kreuzung mit Ruderalis-Genetik stabilisiert, ohne das charakteristische Terpenprofil zu kompromittieren.',
  },
  {
    slug: 'jealousy',
    dokumentiert: true,
    eltern: [
      {
        name: 'Sherbert Bx1',
        kreuzung: 'Sherbet × Sherbet (Rückkreuzung, Sherbet = GSC × Pink Panties)',
        breeder: 'Seed Junky Genetics',
        herkunft: 'Los Angeles, USA',
        note: 'Backcross zur Stärkung der cremigen Sherbet-Eigenschaften',
      },
      {
        name: 'Gelato 41',
        kreuzung: 'Sunset Sherbet × Thin Mint GSC',
        breeder: 'Cookie Fam Genetics',
        herkunft: 'San Francisco, USA',
        note: 'Einer der begehrtesten Gelato-Phenos. Cremig, tropisch, hochpotent.',
      },
    ],
    originStory:
      'Jealousy entstand aus der Feder von JBeezy (Seed Junky Genetics) und wurde 2022 zur Leafly Strain of the Year gewählt, ein seltener Titel, der ihre außergewöhnliche Qualität bestätigt. Sherbert Bx1 gibt ihr das cremig-süße Körpergefühl, während Gelato 41 tropische Frucht- und Minze-Noten beisteuert. Straight Autos hat Jealousy in eine stabile Autoflower-Version überführt, die das hochgelobte THC-Potenzial bis 26% mit dem unkomplizierten Autoflower-Wuchs vereint.',
  },
  {
    slug: 'gelato',
    dokumentiert: true,
    eltern: [
      {
        name: 'Sunset Sherbet',
        kreuzung: 'Girl Scout Cookies × Pink Panties',
        breeder: 'Mr. Sherbinski',
        herkunft: 'San Francisco Bay Area, USA',
        note: 'Mutter vieler Premium-Dessert-Sorten, süß, cremig, unverwechselbar',
      },
      {
        name: 'Thin Mint GSC',
        kreuzung: 'OG Kush × F1 Durban Poison',
        breeder: 'Cookie Fam Genetics (Phenotyp)',
        herkunft: 'San Francisco Bay Area, USA',
        note: 'Phenotyp von Girl Scout Cookies mit besonders minzig-süßem Profil',
      },
    ],
    originStory:
      'Gelato ist eines der einflussreichsten modernen Genetics-Projekte: 2015 von der Cookie Fam Genetics in San Francisco entwickelt, gibt es sie in den Phenos #3, #33, #41 und #45, alle mit diesem unverwechselbaren Gelato-Geschmack. Sunset Sherbet liefert das cremige Dessert-Fundament, Thin Mint GSC (ein Pheno der Girl Scout Cookies) das minzige Herz. Als Autoflower bringt Straight Autos dieses weltweit gefeierte Gen in kompakten, lichtunabhängigen Wuchs.',
  },
  {
    slug: 'amnesia',
    dokumentiert: true,
    eltern: [
      {
        name: 'Amnesia Haze',
        kreuzung: 'Haze × Afghani-Linie + Cambodian / South-Asian Einflüsse',
        breeder: 'Amsterdam (Origin: vor 1990er)',
        herkunft: 'Niederlande / Südostasien / Afghanistan',
        note: 'Cannabis Cup Siegerin 2004 und Sativa Cup 2012, der Inbegriff des Amsterdam-Sativa',
      },
      {
        name: 'Ruderalis',
        herkunft: 'Sibirien / Zentralasien',
        note: 'Träger des Autoflowering-Gens, verleiht lichtunabhängige Blüte',
      },
    ],
    originStory:
      'Amnesia Haze ist eine der berühmtesten Amsterdam-Sorten der Geschichte, mit Cannabis Cup Siegen 2004 und 2012 auf dem Konto. Ihre Elternlinien führen über Haze (Santa Cruz, 1960er), Afghani-Landrace und südostasiatische Sativa-Linien zurück zu den Wurzeln des weltweiten Cannabisanbaus. Durch die Kreuzung mit Ruderalis hat Straight Autos den berauschend-kreativen Sativa-Effekt der Amnesia Haze in Autoflower-Form verfügbar gemacht, für Grower, die Amsterdam-Feeling ohne 12/12-Lichtschema suchen.',
  },
  {
    slug: 'bubblegum',
    dokumentiert: false,
    eltern: [
      {
        name: 'Indiana Bubblegum',
        kreuzung: 'Proprietäre Indiana-Linie (1970er), später mit Northern Lights stabilisiert',
        herkunft: 'Indiana, USA (1970er)',
        note: 'Genaue Elternlinien proprietär, einer der ältesten "süßen" Indica-Stämme Amerikas',
      },
      {
        name: 'Ruderalis',
        herkunft: 'Sibirien / Zentralasien',
        note: 'Träger des Autoflowering-Gens',
      },
    ],
    originStory:
      'Indiana Bubblegum ist eine der ältesten amerikanischen Indica-Linien überhaupt, entwickelt in Indiana in den 1970ern und später in den Niederlanden mit Northern Lights stabilisiert. Ihr unverwechselbares Kaugummi-Süß-Aroma machte sie schnell zur Kultsorte, deren genaue Elternlinien bis heute proprietär und nicht vollständig dokumentiert sind. Straight Autos hat die klassische Bubblegum-Genetik mit Ruderalis kombiniert, um diesen nostalgischen Klassiker im Autoflower-Format für moderne Grower zugänglich zu machen.',
  },
  {
    slug: 'girl-scout-cookies',
    dokumentiert: true,
    eltern: [
      {
        name: 'OG Kush',
        kreuzung: 'Chemdawg × Hindu Kush × Lemon Thai',
        breeder: 'San Fernando Valley OG (Originallinie)',
        herkunft: 'Südkalifornien, USA',
        note: 'Ikone der modernen Cannabis-Zucht, Mutter unzähliger Premium-Sorten',
      },
      {
        name: 'F1 Durban Poison',
        kreuzung: 'Durban Poison (Landrace, Südafrika)',
        herkunft: 'Durban, Südafrika',
        note: 'Reine Sativa-Landrace mit elektrisierendem Effekt, Vater des GSC-Sativa-Anteils',
      },
    ],
    originStory:
      'Girl Scout Cookies wurde von "Jigga" in der Bay Area entwickelt und ist heute der Ausgangspunkt eines ganzen Stammbaums moderner Premium-Sorten. OG Kush liefert das Erdöl-Keks-Fundament, Durban Poison die sativische Leichtigkeit und Kreativität. Als einer der meistverkauften und meistkopierten Stämme der Welt ist GSC der genetische Großvater von Gelato, Sherbet, Cereal Milk und vielen weiteren Straight Autos Sorten. Die Autoflower-Version von Straight Autos überträgt das ikonische Keks-Profil in lichtunabhängige Form.',
  },
  {
    slug: 'blueberry',
    dokumentiert: true,
    eltern: [
      {
        name: 'DJ Short Blueberry',
        kreuzung: 'Afghani × Purple Thai × Thai',
        breeder: 'DJ Short (späte 1970er)',
        herkunft: 'USA / Afghanistan / Thailand',
        note: 'Cannabis Cup 2000, eine der ältesten und einflussreichsten Indica-Linien der Welt',
      },
      {
        name: 'Ruderalis',
        herkunft: 'Sibirien / Zentralasien',
        note: 'Träger des Autoflowering-Gens',
      },
    ],
    originStory:
      'DJ Short Blueberry gilt als eine der bedeutendsten Indica-Linien der Cannabis-Geschichte: Vom legendären Züchter DJ Short in den späten 1970ern entwickelt, gewann sie den Cannabis Cup 2000 und definierte das Konzept des "Fruchtkannabis" neu. Die Kreuzung aus afghaner Indica-Tiefe, Purple Thai-Farbe und Thai-Sativa-Leichtigkeit ergibt diese unverwechselbare Blaubeere-Vanille-Komposition. Als Autoflower bringt Straight Autos diesen ikonischen Klassiker in eine robuste, kompakte Form für jeden Grow.',
  },
  {
    slug: 'skunk-1',
    dokumentiert: true,
    eltern: [
      {
        name: 'Skunk #1',
        kreuzung: 'Afghani × Acapulco Gold × Colombian Gold',
        breeder: 'Sacred Seed Co. (David Watson, späte 1970er)',
        herkunft: 'Nordamerika / Afghanistan / Mexiko / Kolumbien',
        note: 'Die einflussreichste Hybridlinie der Cannabisgeschichte, Basis für hunderte moderner Sorten',
      },
      {
        name: 'Ruderalis',
        herkunft: 'Sibirien / Zentralasien',
        note: 'Träger des Autoflowering-Gens',
      },
    ],
    originStory:
      'Skunk #1 wurde in den späten 1970ern von Sacred Seed Co. (u.a. David Watson / Sam The Skunkman) entwickelt und ist bis heute die genetische Blaupause für stabile, ertragreiche Hybridgenetik weltweit. Afghani-Tiefe trifft auf die Sativa-Energie von Acapulco Gold und Colombian Gold. Das Ergebnis war die erste wirklich stabile Mehrweg-Hybride, die den modernen Cannabis-Standard mitdefinierte. SSH, Super Skunk, UK Cheese, alle tragen Skunk #1 in sich. Als Autoflower macht Straight Autos diesen Urvater der Hybridgenetik für jeden Grower zugänglich.',
  },
  {
    slug: 'la-kush-cake',
    dokumentiert: true,
    eltern: [
      {
        name: 'Wedding Cake',
        kreuzung: 'Triangle Kush × Animal Mints',
        breeder: 'Seed Junky Genetics',
        herkunft: 'Los Angeles, USA',
        note: 'Leafly Strain of the Year 2019, dichte Blüten, cremiges Dessert-Profil',
      },
      {
        name: 'Kush Mints',
        kreuzung: 'Animal Mints × Bubba Kush',
        breeder: 'Seed Junky Genetics',
        herkunft: 'Los Angeles, USA',
        note: 'Kombination aus mentholiger Kühle und schwerer Kush-Tiefe',
      },
    ],
    originStory:
      'LA Kush Cake vereint zwei Seed-Junky-Meisterwerke: Wedding Cake (Leafly Strain of the Year 2019) und Kush Mints. Beide Elternteile tragen OG/Kush-Erbe in sich und ergeben zusammen eine Hochpotenz-Indica-Sorte mit komplexem Vanille-Minze-Kush-Profil. Die LA-Szene liebt diese Sorte für ihre ausgeprägten Blüten und den tief sedierenden Effekt. Straight Autos hat LA Kush Cake als Autoflower stabilisiert und bringt damit Premium-LA-Kush-Qualität in einen 12–14-Wochen-Gesamtzyklus.',
  },
  {
    slug: 'super-silver-haze',
    dokumentiert: true,
    eltern: [
      {
        name: 'Skunk #1',
        kreuzung: 'Afghani × Acapulco Gold × Colombian Gold',
        breeder: 'Sacred Seed Co.',
        herkunft: 'USA / Nordamerika',
        note: 'Erdöl-Fundament und Ertragsstabilität der SSH',
      },
      {
        name: 'Northern Lights',
        kreuzung: 'Afghani × Thai',
        herkunft: 'Pacific Northwest, USA (Schottland stabilisiert)',
        note: 'Robuster, dichter Indica-Rahmen, mehrfacher Cannabis Cup Sieger',
      },
      {
        name: 'Haze',
        kreuzung: 'Santa Cruz Haze (Original 1960er)',
        herkunft: 'Santa Cruz, Kalifornien, USA (1960er)',
        note: 'Elektrisierendes Sativa-Herz der SSH, Quelle des Kreativitäts-Kicks',
      },
    ],
    originStory:
      'Super Silver Haze wurde von Green House Seeds in Amsterdam entwickelt und gewann 1997, 1998 und 1999 dreimal in Folge den Cannabis Cup. Ein bis heute unerreichter Rekord. Die Dreifach-Kreuzung aus Skunk #1, Northern Lights und Haze verbindet Ertragsstärke und Robustheit mit dem elektrisierenden Sativa-Schub von Original Haze. Als Autoflower bringt Straight Autos diesen Amsterdam-Klassiker in lichtunabhängige Form: 9–10 Wochen Blüte statt dem langen Photoperiod-Wuchs.',
  },
  {
    slug: 'cereal-milk',
    dokumentiert: true,
    eltern: [
      {
        name: 'Y Life (Cookies × Cherry Pie)',
        kreuzung: 'Girl Scout Cookies × Cherry Pie',
        breeder: 'Cookies (Berner)',
        herkunft: 'San Francisco, USA',
        note: 'Hybrid aus GSC und der fruchtigen Cherry Pie',
      },
      {
        name: 'Snowman Auto',
        kreuzung: 'Sativa-Phenotyp von Girl Scout Cookies',
        breeder: 'Cookies (Berner)',
        herkunft: 'San Francisco, USA',
        note: 'Sativischer GSC-Pheno, bringt die cremige Helligkeit in das Cereal-Milk-Profil',
      },
    ],
    originStory:
      'Cereal Milk ist die Schöpfung von Berner und Cookies, den gleichen Köpfen hinter GSC und Gelato. Der Name ist Programm: Das Profil erinnert an die süße Milch am Boden einer Schüssel Frühstücksmüsli, cremig, leicht fruchtig, zuckersüß. Y Life (GSC × Cherry Pie) und der sativische Snowman-Pheno ergeben eine ausgewogene Hybrid-Wirkung mit klarer Cookie-DNA. Cereal Milk zeigt, wohin die moderne Cannabiszucht führt: komplexe Dessert-Profile mit Premium-Potenz.',
  },
  {
    slug: 'mendo-juice',
    dokumentiert: false,
    eltern: [
      {
        name: 'Mendo Breath',
        kreuzung: 'OGKB × Mendo Montage',
        herkunft: 'Mendocino County, Nordkalifornien',
        note: 'OGKB = OG Kush Breath, Indica-Schwergewicht aus dem Emerald Triangle',
      },
      {
        name: 'Tropicana Cookies Auto',
        kreuzung: 'Girl Scout Cookies × Tangie',
        herkunft: 'USA',
        note: 'GSC-Basis mit Tangerine-Frische, Elternlinien gut dokumentiert',
      },
    ],
    originStory:
      'Mendo Juice verbindet das schwere Indica-Erbe von Mendo Breath aus dem berühmten Emerald Triangle mit dem tropisch-frischen Profil von Tropicana Cookies. Mendo Breath ist selbst ein Kind von OGKB (OG Kush Breath) und bringt tiefe Körperentspannung; Tropicana Cookies (GSC × Tangie) liefert das Mango-Tangerine-Frische-Element. Hinweis: "Mendo Juice" als spezifische Auto-Bezeichnung ist in kommerziellen Datenbanken nicht vollständig dokumentiert. Die genannten Elternlinien entsprechen dem bekannten Zuchtprogramm.',
  },
  {
    slug: 'lemon-cherry-gelato',
    dokumentiert: false,
    eltern: [
      {
        name: 'Sunset Sherbet',
        kreuzung: 'Girl Scout Cookies × Pink Panties',
        breeder: 'Mr. Sherbinski',
        herkunft: 'San Francisco Bay Area, USA',
        note: 'Dessert-Fundament der Lemon Cherry Gelato',
      },
      {
        name: 'Girl Scout Cookies / Gelato (Bagseed)',
        kreuzung: 'OG Kush × F1 Durban Poison (GSC) / Sunset Sherbet × Thin Mint GSC (Gelato)',
        breeder: 'Backpackboyz (LA)',
        herkunft: 'Los Angeles, USA',
        note: 'Ursprung umstritten: Leafly nennt Gelato-Bagseed (= Sunset Sherbet × GSC) ODER Gelato × Runtz',
      },
    ],
    originStory:
      'Lemon Cherry Gelato ist eine der begehrtesten modernen Genetiken, entwickelt von Backpackboyz in Los Angeles. Ihr Profil aus Zitronengelato, Kirsche und cremiger Sahne ist sofort erkennbar und hat sie schnell zum Premium-Sammlerstück gemacht. Die genaue Herkunft ist umstritten: Leafly dokumentiert sie als "Gelato-Bagseed" (Sunset Sherbet × GSC), andere Quellen sprechen von Gelato × Runtz. Straight Autos hat die dominanten Phenotyp-Eigenschaften als Auto stabilisiert und setzt auf das klassische Sherbet-GSC-Elternpaar.',
  },
  {
    slug: 'strawberry-haze',
    dokumentiert: false,
    eltern: [
      {
        name: 'Northern Lights × Haze',
        kreuzung: 'Northern Lights (Afghani × Thai) × Haze (Original, Santa Cruz)',
        herkunft: 'Amsterdam',
        note: 'Kombination aus robustem Indica-Rahmen (NL) und klassischer Haze-Energie',
      },
      {
        name: 'Swiss Sativa',
        kreuzung: 'Proprietäre schweizerische Sativa-Linie',
        herkunft: 'Schweiz',
        note: 'Assoziiert mit Barney\'s Farm; genaue Zusammensetzung nicht öffentlich dokumentiert',
      },
    ],
    originStory:
      'Strawberry Haze ist die Schöpfung von Barney\'s Farm Amsterdam und verbindet die Energie der klassischen Haze-Genetik mit dem lieblichen Erdbeere-Aroma. Northern Lights stabilisiert den Wuchs, Swiss Sativa gibt den fruchtigen Frischecharakter. Hinweis: Verschiedene Zuchtbetriebe bieten "Strawberry Haze" mit unterschiedlichen Elternlinien an (z.B. Strawberry Cough × Haze). Unsere Version folgt der Northern Lights × Haze × Swiss Sativa Linie, wie sie von Barney\'s Farm bekannt ist.',
  },
  {
    slug: 'blue-cheese',
    dokumentiert: true,
    eltern: [
      {
        name: 'DJ Short Blueberry',
        kreuzung: 'Afghani × Purple Thai × Thai',
        breeder: 'DJ Short (späte 1970er)',
        herkunft: 'USA / Afghanistan / Thailand',
        note: 'Cannabis Cup 2000, Blaubeere-Ikone der Indica-Genetik',
      },
      {
        name: 'UK Cheese (Exodus Cheese)',
        kreuzung: 'Phänotyp-Selektion aus Skunk #1',
        breeder: 'Exodus Crew (UK, frühe 1990er)',
        herkunft: 'England, UK (frühe 1990er)',
        note: 'Ikonischer britischer Phenotyp, bekannt für sein unverwechselbares Käse-Aroma und den Kult-Status in der UK-Szene',
      },
    ],
    originStory:
      'Blue Cheese entstand durch die Verbindung zweier Kultstämme: DJ Short Blueberry und UK Cheese (Exodus Cheese). Exodus Cheese ist eine legendäre Phänotyp-Selektion aus Skunk #1, die in den frühen 1990ern in England entstand und im UK sofort Kultstatus erlangte. Ihr intensives Käse-Aroma ist unvergesslich. Die Kreuzung mit Blueberry erzeugt eine polarisierende, aber absolut unverwechselbare Kombination: würzig-käsig trifft auf fruchtig-süß. Ein Kontrast-Meisterstück für Sammler mit Sinn für das Besondere.',
  },

  // ── 10 NEUE SORTEN ──

  {
    slug: 'gmo',
    dokumentiert: true,
    eltern: [
      {
        name: 'Chemdawg',
        kreuzung: 'Umstrittene Herkunft: Thai × Nepalese oder Massachusetts Super Skunk × Dog Bud',
        breeder: 'Chemdog (USA, frühe 1990er)',
        herkunft: 'New England, USA',
        note: 'Mutter unzähliger moderner Kraft-Genetiken, berühmt für chemisch-dieseligen Geruch und hohen THC-Gehalt',
      },
      {
        name: 'Girl Scout Cookies Auto',
        kreuzung: 'OG Kush × Durban Poison (F1)',
        breeder: 'Cookie Fam, San Francisco',
        herkunft: 'San Francisco Bay Area, USA',
        note: 'Kulturikone der modernen Cannabiszucht, verleiht GMO das Cookie-Süße als Gegenpol zum Chemdawg-Diesel',
      },
    ],
    originStory:
      'GMO, auch bekannt als Garlic Cookies oder GMO Cookies, ist eine Chemdawg × Girl Scout Cookies Kreuzung, die ursprünglich von Divine Genetics in den USA entwickelt wurde. Der ungewöhnliche Name spiegelt das Profil wider: schwerer Knoblauch-Geruch, Diesel, Erde. Eine Sorte, die polarisiert, aber bei Kennern einen festen Platz hat. Straight Autos hat die dominanten Indica-Eigenschaften als kompakte Autoflower-Version stabilisiert und bringt diese intensive Genetik in einen 12–14-Wochen-Gesamtzyklus.',
  },
  {
    slug: 'mimosa',
    dokumentiert: true,
    eltern: [
      {
        name: 'Clementine',
        kreuzung: 'Tangie × Lemon Skunk',
        breeder: 'Crockett Family Farms',
        herkunft: 'USA',
        note: 'Hochgelobter Zitrus-Sativa-Hybrid, mehrfacher Cannabis Cup Sieger in der Kategorie Hybrid',
      },
      {
        name: 'Purple Punch Auto',
        kreuzung: 'Larry OG × Granddaddy Purple (autoflowernde Variante)',
        herkunft: 'USA',
        note: 'Fruchtiger Indica-Hybrid mit Trauben- und Heidelbeere-Profil, stabilisiert als Autoflower',
      },
    ],
    originStory:
      'Mimosa wurde von Symbiotic Genetics entwickelt und verbindet den preisgekrönten Zitrus-Sativa Clementine mit dem fruchtigen Indica-Charakter von Purple Punch. Der Name ist Programm: frische Orangen-Grapefruit-Noten mit einer Sativa-Energie, die an ein belebendes Morgengetränk erinnert. Als Autoflower-Version bringt Straight Autos diese Kombination ohne Lichtzyklus-Abhängigkeit in kompakte Form, 12–14 Wochen von Samen bis Ernte.',
  },
  {
    slug: 'biscotti',
    dokumentiert: true,
    eltern: [
      {
        name: 'Gelato 25',
        kreuzung: 'Sunset Sherbet × Thin Mint GSC',
        breeder: 'Cookies (Berner)',
        herkunft: 'San Francisco, USA',
        note: 'Einer der beliebtesten Gelato-Phenotypen mit ausgeprägtem Dessert-Profil und hoher Potenz',
      },
      {
        name: 'Sour Florida OG Auto',
        kreuzung: 'SFV OG × Sour Diesel (autoflowernde Variante)',
        herkunft: 'Florida / Westküste USA',
        note: 'Erdig-souriges OG-Fundament, stabilisiert als Autoflower-Kreuzung',
      },
    ],
    originStory:
      'Biscotti ist eine Schöpfung aus dem Cookies-Universum: Gelato 25 kreuzt sich mit Sour Florida OG und ergibt eine Sorte mit tiefem Dessert-Charakter und einem erdig-würzigen Unterton. Der Name beschreibt das Profil präzise: süßes Keksaroma mit einem Hauch Erde und Nuss. Straight Autos hat die dominanten Indica-Eigenschaften in einer kompakten Autoflower-Version stabilisiert, die in 12–14 Wochen erntebereit ist.',
  },
  {
    slug: 'slurricane',
    dokumentiert: true,
    eltern: [
      {
        name: 'Do-Si-Dos',
        kreuzung: 'OG Kush Breath × Face Off OG',
        breeder: 'Archive Seed Bank',
        herkunft: 'Portland, Oregon, USA',
        note: 'Hochpotenter Indica-Hybrid mit süßem Blumen-Erden-Profil, mehrfach ausgezeichnet',
      },
      {
        name: 'Purple Punch Auto',
        kreuzung: 'Larry OG × Granddaddy Purple (autoflowernde Variante)',
        herkunft: 'USA',
        note: 'Bringt das typische Beeren-Trauben-Profil und tiefe Indica-Körperwirkung in die Kreuzung',
      },
    ],
    originStory:
      'Slurricane wurde von In House Genetics entwickelt und verbindet zwei Indica-Schwergewichte: Do-Si-Dos und Purple Punch. Das Ergebnis ist eine Sorte mit intensivem Beeren-Trauben-Aroma und einer schweren, sedierenden Indica-Wirkung. Als Autoflower-Version bringt Straight Autos diese US-Westküsten-Genetik in kompakter Form nach Europa, 12–14 Wochen seed-to-harvest.',
  },
  {
    slug: 'white-truffle',
    dokumentiert: true,
    eltern: [
      {
        name: 'Peanut Butter Breath',
        kreuzung: 'Do-Si-Dos × Mendo Breath',
        breeder: 'ThugPug Genetics',
        herkunft: 'USA',
        note: 'Bekannt für das charakteristische nussig-erdige Profil und hohe Harzproduktion',
      },
      {
        name: 'White OG Auto',
        kreuzung: 'The White × SFV OG Kush (autoflowernde Variante)',
        herkunft: 'USA',
        note: 'The White ist berühmt für außergewöhnlichen Trichombesatz ohne dominantes Eigengeruch, OG gibt das Fundament',
      },
    ],
    originStory:
      'White Truffle ist ein Gorilla Butter Phänotyp (Peanut Butter Breath × White OG), der sich durch sein ungewöhnliches Profil aus Erde, Nuss und Pilzaromen auszeichnet. Nichts Fruchtiges, nichts Süßes, aber ein Aroma-Charakter, der sich sofort einprägt. Hoher THC-Gehalt bis 26%, dichter Harzbesatz. Eine Sorte, die man als Sammler einmal gezogen haben sollte. Straight Autos hat die stabilen Indica-Eigenschaften als Autoflower-Version verfügbar gemacht.',
  },
  {
    slug: 'super-boof',
    dokumentiert: false,
    eltern: [
      {
        name: 'Black Cherry Punch',
        kreuzung: 'Purple Punch × Black Cherry Pie',
        herkunft: 'USA',
        note: 'Fruchtig-kirschiger Indica-Hybrid mit schönem Farbspiel im Canopy',
      },
      {
        name: 'Tropicana Cookies Auto',
        kreuzung: 'Girl Scout Cookies × Tangie (autoflowernde Variante)',
        herkunft: 'USA',
        note: 'Bringt Zitrus-Energie und die GSC-Basis in die Kreuzung, stabilisiert als Autoflower',
      },
    ],
    originStory:
      'Super Boof ist eine Kreuzung aus Black Cherry Punch und Tropicana Cookies, die für ihre bunte Farbpracht und das tropisch-fruchtige Profil bekannt ist. Als Hybrid-Autoflower verbindet Super Boof die Süße der Cherry-Punch-Linie mit der Zitrus-Energie von Tropicana Cookies. Hinweis: "Super Boof" taucht in verschiedenen Zucht-Kontexten auf, genaue Elternlinien variieren je nach Anbieter. Die hier beschriebene Variante folgt der verbreitetsten Black-Cherry-Punch-Linie.',
  },
  {
    slug: 'peanut-butter-breath',
    dokumentiert: true,
    eltern: [
      {
        name: 'Do-Si-Dos',
        kreuzung: 'OG Kush Breath × Face Off OG',
        breeder: 'Archive Seed Bank',
        herkunft: 'Portland, Oregon, USA',
        note: 'Potenter Indica-Hybrid mit blumig-süßem Profil, mehrfach ausgezeichnet',
      },
      {
        name: 'Mendo Breath Auto',
        kreuzung: 'OGKB × Mendo Montage (autoflowernde Variante)',
        herkunft: 'Mendocino County, Nordkalifornien, USA',
        note: 'Schweres Indica-Erbe aus dem Emerald Triangle, bekannt für erdiges Nuss-Aroma',
      },
    ],
    originStory:
      'Peanut Butter Breath wurde von ThugPug Genetics entwickelt und verbindet Do-Si-Dos mit Mendo Breath. Der Name trifft exakt das Profil: Erdnussbutter, Vanille, blumige Erde. Eine Sorte, die in der US-Szene schnell Kultstatus erlangt hat. Straight Autos hat die robusten Hybrid-Eigenschaften als Autoflower stabilisiert und macht diese Westküsten-Genetik in einem 12–14-Wochen-Zyklus zugänglich.',
  },
  {
    slug: 'rainbow-belts',
    dokumentiert: false,
    eltern: [
      {
        name: 'Zkittlez',
        kreuzung: 'Grape Ape × Grapefruit (+undiskl. dritte Linie)',
        breeder: 'Terp Hogz / 3rd Gen Family',
        herkunft: 'Nordkalifornien, USA',
        note: 'Emerald Cup Siegerin 2016, berühmt für fruchtig-süßes Terpen-Profil',
      },
      {
        name: 'Moonbow Auto',
        kreuzung: 'Do-Si-Dos × Zkittlez (autoflowernde Variante)',
        herkunft: 'USA',
        note: 'Fruchtig-erdige Kreuzung aus der Zkittlez-Familie, stabilisiert als Autoflower',
      },
    ],
    originStory:
      'Rainbow Belts verbindet zwei Mitglieder der Zkittlez-Familie und erzeugt ein außergewöhnlich süßes, fruchtiges Profil, das an bunte Fruchtgummis erinnert. Die starke Zkittlez-DNA auf beiden Seiten der Kreuzung sorgt für Konsistenz im Aroma. Viele Phänotypen zeigen bunte Farbakzente bei kühlen Temperaturen. Hinweis: Rainbow Belts taucht in verschiedenen Zucht-Kontexten auf, die hier beschriebene Version folgt der Zkittlez × Moonbow-Linie.',
  },
  {
    slug: 'shishkaberry',
    dokumentiert: true,
    eltern: [
      {
        name: 'DJ Short Blueberry',
        kreuzung: 'Afghani × Purple Thai × Thai',
        breeder: 'DJ Short (späte 1970er)',
        herkunft: 'USA / Afghanistan / Thailand',
        note: 'Cannabis Cup 2000, Blaubeere-Ikone der Indica-Genetik mit charakteristischen blauen Farbtönen',
      },
      {
        name: 'Afghani Auto',
        kreuzung: 'Reiner Afghani-Landrace, autoflowernde Variante',
        herkunft: 'Afghanistan / Hindu-Kush-Region',
        note: 'Robuste Landrace-Genetik, gibt dem Shishkaberry seine Indica-Stärke und Widerstandsfähigkeit',
      },
    ],
    originStory:
      'Shishkaberry wurde ursprünglich von Spice of Life Seeds entwickelt als Blueberry × Afghani Kreuzung. Der Name leitet sich von "Shish Kebab" ab und spielt auf die dichten, aufgereihten Blüten hin. DJ Shorts Blaubeere-DNA sorgt für das intensive Beeren-Profil und die mögliche violette Färbung, Afghani gibt Robustheit und Indica-Stärke. Straight Autos hat diese klassische Indica-Kombination als Autoflower verfügbar gemacht.',
  },
  {
    slug: 'deimos',
    dokumentiert: true,
    eltern: [
      {
        name: 'OG Kush',
        kreuzung: 'Chemdawg 91 × Lemon Thai × Pakistani Chitral Kush',
        herkunft: 'Westküste USA (urspr. Florida)',
        note: 'Legendäre Kush-Linie, gibt Deimos das klassische Erdig-Kiefer-Profil und die Indica-Tiefe',
      },
      {
        name: 'Blueberry Auto',
        kreuzung: 'DJ Short Blueberry × Ruderalis-Linie',
        herkunft: 'USA / Zentralasien',
        note: 'Bringt die autoflowernden Eigenschaften und einen Hauch Süße in die Kreuzung',
      },
    ],
    originStory:
      'Deimos ist nach dem kleinen Marsmond benannt und hat einen passend soliden Charakter: eine Indica-dominante Autoflower auf OG-Kush-Basis mit Blueberry-Ergänzung. OG Kush gibt das charakteristische Erdig-Kiefer-Profil, Blueberry Auto bringt autoflowernde Eigenschaften und etwas Süße. Robuste Genetik mit guter Stresstoleranz. Straight Autos hat Deimos für schnelle, unkomplizierte Indoor-Grows optimiert.',
  },
  // ── Coming Soon ──

  {
    slug: 'og-kush',
    dokumentiert: true,
    eltern: [
      {
        name: 'Chemdawg 91',
        kreuzung: "Chem's Sister (OG × unbekannte Thai-Linie, Grateful Dead-Tour-Samen 1991)",
        breeder: 'Chemdog',
        herkunft: 'USA',
        note: 'Einer der einflussreichsten US-Stämme, Ausgangspunkt für Gorilla Glue, OG Kush, Sour Diesel und viele weitere',
      },
      {
        name: 'Hindu Kush Auto',
        kreuzung: 'Reiner Landrace-Indica aus dem Hindu-Kush-Gebirge × Ruderalis',
        herkunft: 'Afghanistan / Pakistan',
        note: 'Archetypische Indica-Linie, gibt OG Kush seine erdige Tiefe und das Kiefer-Harz-Profil',
      },
    ],
    originStory:
      'OG Kush ist seit den frühen 1990ern der Maßstab für US-Premiumgenetiken. Chemdawg 91, selbst eine Legende aus der Grateful-Dead-Tour-Szene, trifft auf den uralten Hindu-Kush-Landrace und ergibt eine Sorte, aus der sich fast alles der modernen US-Zucht ableitet. Das charakteristische Kiefern-Zitrus-Erdöl-Profil ist auf allen Märkten sofort wiedererkennbar. Straight Autos bringt diese Referenzgenetik als stabile Autoflower-Version, die kompakter und schneller ist als die klassische Photoperiod-OG, ohne das Profil zu opfern.',
  },
  {
    slug: 'purple-punch',
    dokumentiert: true,
    eltern: [
      {
        name: 'Larry OG',
        kreuzung: 'OG Kush × SFV OG',
        breeder: 'Cali Connection',
        herkunft: 'Südkalifornien, USA',
        note: 'Bekannte Kush-Linie mit ruhigem Körpereffekt und Kiefer-Zitrus-Aroma',
      },
      {
        name: 'Granddaddy Purple Auto',
        kreuzung: 'Purple Urkle × Big Bud Auto',
        breeder: 'Ken Estes (Granddaddy Purple)',
        herkunft: 'Nordkalifornien, USA',
        note: 'Mutter des Trauben-Beeren-Profils und der ikonischen violetten Blattfärbung',
      },
    ],
    originStory:
      'Purple Punch hat sich in der US-Szene als Dessert-Indica par excellence etabliert. Larry OG gibt das Kush-Fundament, Granddaddy Purple das ikonische Trauben-Blaubeere-Profil und die violetten Farbnuancen, die diese Sorte in der Reife so beeindruckend aussehen lassen. Als Autoflower kombiniert Purple Punch alle diese Eigenschaften mit schnellem Zyklus und kompaktem Wuchs. Eine der wenigen Sorten, die sowohl optisch als auch geschmacklich komplett überzeugen.',
  },
  {
    slug: 'northern-lights',
    dokumentiert: true,
    eltern: [
      {
        name: 'Afghani Landrace',
        kreuzung: 'Reiner Indica-Landrace aus Afghanistan',
        herkunft: 'Afghanistan',
        note: 'Archetypischer Indica, bis heute Grundlage der meisten modernen Indica-Sorten weltweit',
      },
      {
        name: 'Thai Auto',
        kreuzung: 'Thai Sativa-Landrace × Ruderalis',
        herkunft: 'Thailand',
        note: 'Gibt Northern Lights die Sativa-Energie und autoflowernde Eigenschaften',
      },
    ],
    originStory:
      'Northern Lights ist eine der bekanntesten Cannabis-Sorten aller Zeiten, mehrfacher Cannabis-Cup-Sieger seit den 1980ern und bis heute im Sortiment fast jeder seriösen Zucht. Afghani Landrace trifft auf Thai, zwei der ältesten reinen Linien der Welt. Das ergibt einen Indica, der so stabil, so zuverlässig und so ausgeprägt in seinem Erdbeeren-Süße-Profil ist, dass er seit 40 Jahren ein Maßstab bleibt. Als Autoflower-Version macht Northern Lights jetzt auch den Balkon-Grow und den kleinen Indoor-Bereich zu einem ernsthaften Projekt.',
  },
  {
    slug: 'zkittlez',
    dokumentiert: true,
    eltern: [
      {
        name: 'Grape Ape',
        kreuzung: 'Mendocino Purps × Skunk × Afghani',
        breeder: 'Apothecary Genetics / Barney\'s Farm',
        herkunft: 'Nordkalifornien, USA',
        note: 'Legendäre Trauben-Indica mit dichtem Harz, gibt Zkittlez das fruchtige Terpenprofil',
      },
      {
        name: 'Grapefruit Auto',
        kreuzung: 'Grapefruit × Cinderella 99 × Ruderalis',
        herkunft: 'USA',
        note: 'Bringt die Zitrus-Energie und autoflowernde Eigenschaften in die Kreuzung',
      },
    ],
    originStory:
      'Zkittlez wurde von Terp Hogz und 3rd Gen Family gezüchtet und hat 2016 den Emerald Cup gewonnen. Die Frucht-Terpen-Palette ist in der modernen Cannabiszucht kaum zu übertreffen. Grape Ape gibt das Trauben-Indica-Fundament, Grapefruit die Zitrus-Energie. Das Ergebnis ist eine Fruchtbombe, die ihren Namen vollkommen verdient. Straight Autos hat diese Genetik als stabilen Autoflower-Phänotyp aufbereitet, der die Terpen-Intensität des Originals erhält.',
  },
  {
    slug: 'blackruntz',
    dokumentiert: true,
    eltern: [
      {
        name: 'Black Cherry Punch',
        kreuzung: 'Black Cherry Pie × Purple Punch',
        breeder: 'Symbiotic Genetics',
        herkunft: 'USA',
        note: 'Intensives Kirsch-Beeren-Profil mit dunkel-violetten Phänotypen, hochbegehrt in der US-Sammler-Szene',
      },
      {
        name: 'Runtz Auto',
        kreuzung: 'Zkittlez × Gelato Auto',
        breeder: 'Cookies Farms',
        herkunft: 'Los Angeles, USA',
        note: 'Bringt die bekannte Runtz-Süße, hohe Potenz und autoflowernde Eigenschaften',
      },
    ],
    originStory:
      'Blackruntz kombiniert zwei der meistgesuchten US-Genetiken: Black Cherry Punch, bekannt für sein tiefes Kirsch-Beeren-Profil und dunkle Phänotypen, mit der Runtz-Linie, die für ihre Süße und Potenz weltweit gesammelt wird. Das Ergebnis ist eine Sorte, die THC-Werte bis 26% mit einem Kirscharoma verbindet, das sofort wiedererkennbar ist. Als Autoflower-Version macht Straight Autos diese begehrte US-Genetik erstmals als schnellen Anbau verfügbar.',
  },
]

const geneticsMap = new Map(geneticsData.map(g => [g.slug, g]))

export function getStrainGenetics(slug: string): StrainGenetics | undefined {
  return geneticsMap.get(slug)
}
