export interface LocationItem {
  slug: string;
  name: string;
  subtitle: string;
  region: string;
  distanceFromAktau: string;
  coordinates: string;
  mapX: number; // 0..1000 SVG coord
  mapY: number; // 0..560 SVG coord
  bestSeason: string;
  elevationOrFact: string;
  image: string;
  alt: string;
  seoTitle: string;
  seoDescription: string;
  shortDesc: string;
  fullText: string[];
  practicalTip: string;
  tourSlugs: string[];
}

export const LOCATIONS: LocationItem[] = [
  {
    slug: 'bozzhyra',
    name: 'Bozzhyra',
    subtitle: 'Chalk Cliffs & Fangs of Ustyurt',
    region: 'Ustyurt Plateau',
    distanceFromAktau: '295 km SE of Aktau',
    coordinates: '43.418° N, 54.072° E',
    mapX: 760,
    mapY: 365,
    bestSeason: 'April to May, September to October',
    elevationOrFact: 'Limestone spires up to 250 m high',
    image: '/images/locations/bozzhyra.webp',
    alt: 'White chalk cliff formations of Bozzhyra on the western edge of the Ustyurt Plateau',
    seoTitle: 'Bozzhyra Canyon, Mangystau: 4x4 Tours from Aktau & Viewpoints',
    seoDescription:
      'Visit Bozzhyra upper rim viewpoints, Mars Panorama, Dragon Crest and the lower Fangs canyon by 4x4 from Aktau. Day trips and overnight desert camps.',
    shortDesc:
      'Massive white limestone amphitheater carved out of the ancient Tethys seabed, crowned by twin 250-meter spires known as the Fangs.',
    fullText: [
      'Bozzhyra marks the western escarpment of the Ustyurt Plateau, where wind and water sculpted ancient marine limestone into towering white walls, mesas and twin chalk spires rising up to 250 meters above the basin floor.',
      'Our multi-day expeditions explore all three levels: the Mars Panorama and Dragon Crest overlooks on the upper rim, the middle terrace, and an overnight tent camp directly on the canyon floor below the Fangs.',
    ],
    practicalTip:
      'Temperatures on the exposed Ustyurt plateau often run 10 to 15 °C cooler or windier than Aktau. Always pack a windproof shell and warm evening layer.',
    tourSlugs: ['7-day', '6-day', '5-day', '4-day', '3-day', '2-day', '1-day'],
  },
  {
    slug: 'tuzbair',
    name: 'Tuzbair Salt Flat',
    subtitle: 'White Escarpment & Mirror Sor',
    region: 'Central Mangystau',
    distanceFromAktau: '260 km E of Aktau',
    coordinates: '44.031° N, 53.268° E',
    mapX: 645,
    mapY: 225,
    bestSeason: 'Late April to May (steppe blooms) & Autumn',
    elevationOrFact: 'Natural chalk arch & 19th-century saiga traps',
    image: '/images/locations/tuzbair.webp',
    alt: 'White chalk plateau and salt crust of Tuzbair salt flat in Mangystau',
    seoTitle: 'Tuzbair Salt Flat, Mangystau: Chalk Cliffs & 4x4 Tours from Aktau',
    seoDescription:
      'Explore Tuzbair salt flat, the natural limestone arch and Ustyurt white cliffs on a 1-day or multi-day 4x4 tour from Aktau with Mangystau Tour 999.',
    shortDesc:
      'A blinding white salt marsh beneath vertical chalk cliffs, famous for its natural rock arch, mirror reflections after rain and historic 19th-century stone aran traps.',
    fullText: [
      'Tuzbair combines a sprawling salt crust (sor) with a sheer white chalk escarpment carved into pillars, ridges and a natural limestone arch.',
      'Near the plateau edge stand two stone aran enclosures built in the 19th century to herd wild saiga antelope, preserved today as historical monuments. Late April and May bring wild tulips across the surrounding steppe.',
    ],
    practicalTip:
      'Summer heat reflects sharply off the white salt floor, while winter winds cut across the plateau. Sunglasses and high-SPF sunblock are essential year-round.',
    tourSlugs: ['7-day', '6-day', '5-day', '4-day', '1-day'],
  },
  {
    slug: 'torysh',
    name: 'Torysh Valley of Spheres',
    subtitle: 'Field of Giant Stone Concretions',
    region: 'Northern Mangystau',
    distanceFromAktau: '115 km NE of Aktau',
    coordinates: '44.324° N, 51.608° E',
    mapX: 390,
    mapY: 168,
    bestSeason: 'March to November',
    elevationOrFact: 'Spherical rock nodules up to 4 meters across',
    image: '/images/locations/torysh.webp',
    alt: 'Giant spherical stone concretions scattered across the Torysh steppe in Mangystau',
    seoTitle: 'Torysh Valley of Balls, Mangystau: Stone Spheres & 4x4 Tours',
    seoDescription:
      'Walk among thousands of giant stone spheres up to 4 meters wide in Torysh Valley on a 1-day or multi-day 4x4 tour from Aktau.',
    shortDesc:
      'Thousands of round and oval stone nodules up to four meters in diameter scattered across the steppe, formed in Jurassic sandy and clay sediments.',
    fullText: [
      'Torysh holds one of Kazakhstan’s strangest geological formations: thousands of spherical, oval and split stone concretions reaching up to four meters across. Geologists have studied their radial mineral growth around central cores for over 250 years.',
      'Some concretions are dense and crystalline, while others weather into cracked shells that reveal layered interiors.',
    ],
    practicalTip:
      'Torysh sits on the northern corridor alongside Kok-Kala, Mount Sherkala and Airakty, making it an easy Day 1 highlight on every loop.',
    tourSlugs: ['7-day', '6-day', '5-day', '4-day', '3-day', '2-day', '1-day'],
  },
  {
    slug: 'airakty',
    name: 'Airakty Valley of Castles',
    subtitle: 'Spired Chalk Towers & Ancient Petroglyphs',
    region: 'Northern Mangystau',
    distanceFromAktau: '175 km NE of Aktau',
    coordinates: '44.178° N, 52.142° E',
    mapX: 495,
    mapY: 190,
    bestSeason: 'April to May & September to October',
    elevationOrFact: 'Rock carvings of camels, horses & mouflons',
    image: '/images/locations/airakty.webp',
    alt: 'Towering chalk remnants of Airakty Valley of Castles at dusk in Mangystau',
    seoTitle: 'Airakty Valley of Castles, Mangystau: 4x4 Tours & Desert Camping',
    seoDescription:
      'Camp beneath the castle-shaped chalk spires of Airakty Valley in Mangystau and see ancient petroglyphs on a 4x4 tour from Aktau.',
    shortDesc:
      'Eroded limestone remnant peaks shaped like fortress towers and colonnades, lined with rock engravings of camels, mouflons and horses.',
    fullText: [
      'Named the Valley of Castles for its pointed spires and terraced cliff faces, Airakty looks like a ruined desert citadel when low sunset light catches the chalk walls.',
      'Rock panels along the slopes preserve petroglyphs left by ancient hunters and nomadic herders depicting camels, horses and wild mouflons. In spring, wildflowers carpet the valley floor around our campsite.',
    ],
    practicalTip:
      'Just 15 minutes from Airakty lies the Kogez ethnovillage, where private tour guests can swap a tent night for a traditional yurt with hot showers.',
    tourSlugs: ['7-day', '6-day', '5-day', '4-day', '3-day', '2-day', '1-day'],
  },
  {
    slug: 'kyzylkup',
    name: 'Kyzylkup (Tiramisu Canyon)',
    subtitle: 'Red & White Layered Chalk Hills',
    region: 'Southern Mangystau',
    distanceFromAktau: '265 km SE of Aktau',
    coordinates: '43.469° N, 53.681° E',
    mapX: 700,
    mapY: 345,
    bestSeason: 'March to November',
    elevationOrFact: 'Alternating iron-oxide clay and white chalk strata',
    image: '/images/locations/kyzylkup.webp',
    alt: 'Red and white striped sedimentary hills of Kyzylkup Tiramisu Canyon',
    seoTitle: 'Kyzylkup Tiramisu Canyon, Mangystau: Tours from Aktau',
    seoDescription:
      'See the red-and-white striped sedimentary ridges of Kyzylkup (Tiramisu Canyon) near Mount Bokty on a Mangystau 4x4 tour from Aktau.',
    shortDesc:
      'Striped hills of white chalk and iron-rich terracotta clay north of Mount Bokty, nicknamed Tiramisu Canyon for its dessert-like banding.',
    fullText: [
      'Located just north of Mount Bokty, Kyzylkup exposes sharply defined horizontal bands of white marine chalk and reddish iron-bearing clay, creating warm layered ridges that glow deep ochre at sunset.',
      'A recently improved road brings the outer ridge within reach of day trips, while overnight tours camp inside the quieter inner amphitheater.',
    ],
    practicalTip:
      'Best photographed during the final two hours before sunset when the red iron bands intensify against pale chalk.',
    tourSlugs: ['7-day', '6-day', '5-day', '4-day', '3-day', '2-day', '1-day'],
  },
  {
    slug: 'mount-bokty',
    name: 'Mount Bokty',
    subtitle: 'Isolated Mesa from the 1,000 Tenge Banknote',
    region: 'Southern Mangystau',
    distanceFromAktau: '260 km SE of Aktau',
    coordinates: '43.391° N, 53.635° E',
    mapX: 685,
    mapY: 388,
    bestSeason: 'Dry days, March to November',
    elevationOrFact: '165 m isolated seabed remnant mesa',
    image: '/images/locations/mount-bokty.webp',
    alt: 'Isolated layered mesa of Mount Bokty rising above the Mangystau desert',
    seoTitle: 'Mount Bokty, Mangystau: Desert Mesa Tours from Aktau',
    seoDescription:
      'Photograph isolated 165-meter Mount Bokty on a 4x4 tour through southern Mangystau, combined with Kyzylkup and Bozzhyra.',
    shortDesc:
      'A lone 165-meter layered mesa rising from a flat salt basin, shaped like an upturned boat from one angle and a stepped pyramid from the other.',
    fullText: [
      'Standing alone on an ancient sea floor inside the Mangystau protected landscape, Mount Bokty rises roughly 165 meters above the surrounding plain. Its crisp silhouette appears on Kazakhstan’s 1,000 tenge banknote.',
      'Layered white, cream and ochre strata make it one of the most recognizable landmarks between Kyzylkup and Bozzhyra.',
    ],
    practicalTip:
      'Access tracks cross low-lying clay pans. During or immediately after rain, vehicles bypass Bokty to avoid bogging down and damaging the terrain.',
    tourSlugs: ['7-day', '6-day', '5-day', '4-day', '3-day', '2-day', '1-day'],
  },
  {
    slug: 'ybykty-sai',
    name: 'Ybykty-Sai Gorge',
    subtitle: 'Honeycomb Limestone Slot Canyon',
    region: 'Central Mangystau',
    distanceFromAktau: '145 km E of Aktau',
    coordinates: '43.920° N, 52.425° E',
    mapX: 525,
    mapY: 268,
    bestSeason: 'March to November',
    elevationOrFact: '3 to 6 m sculpted walls, 41 to 66 million years old',
    image: '/images/locations/ybykty-sai.webp',
    alt: 'Lace-like honeycomb weathered limestone walls inside Ybykty-Sai Gorge',
    seoTitle: 'Ybykty-Sai Gorge, Mangystau: Honeycomb Canyon 4x4 Tours',
    seoDescription:
      'Walk through the wind-carved honeycomb limestone walls of Ybykty-Sai Gorge on a 1-day or multi-day 4x4 tour from Aktau.',
    shortDesc:
      'A narrow desert slot canyon with 3 to 6 meter limestone walls eroded by water and wind into intricate coral and honeycomb patterns.',
    fullText: [
      'Although Ybykty-Sai stretches only a few hundred meters and narrows to roughly a meter wide in places, its 3 to 6 meter limestone walls hold some of the finest natural stone lacework in Central Asia.',
      'Carved from Paleogene rock layers 41 to 66 million years old, the canyon shifts between warm gold and deep shadow as the sun moves overhead.',
    ],
    practicalTip:
      'Located just 145 km from Aktau, Ybykty-Sai pairs smoothly with Karaman-Ata mosque on our shortest 1-day Route 6.',
    tourSlugs: ['7-day', '6-day', '5-day', '4-day', '1-day'],
  },
  {
    slug: 'shakpak-ata',
    name: 'Shakpak-Ata Mosque',
    subtitle: '10th to 13th Century Underground Rock Mosque',
    region: 'Tupkaragan Peninsula',
    distanceFromAktau: '130 km N of Aktau',
    coordinates: '44.439° N, 51.132° E',
    mapX: 305,
    mapY: 132,
    bestSeason: 'Year-round',
    elevationOrFact: 'Oldest rock-cut architectural monument in Western Kazakhstan',
    image: '/images/locations/shakpak-ata.webp',
    alt: 'Cliffside entrance to the ancient rock-cut Shakpak-Ata underground mosque',
    seoTitle: 'Shakpak-Ata Underground Mosque, Mangystau: History & Tours',
    seoDescription:
      'Visit Shakpak-Ata, the oldest rock-cut underground mosque in Western Kazakhstan, on a 1-day or multi-day 4x4 tour from Aktau.',
    shortDesc:
      'Cross-shaped subterranean mosque carved directly into a solid chalk promontory between the 10th and 13th centuries, surrounded by an ancient stone necropolis.',
    fullText: [
      'Hewn straight into the limestone cliffside of the Tupkaragan Peninsula, Shakpak-Ata is the oldest surviving architectural monument in Western Kazakhstan.',
      'Inside, four main vaulted halls converge under a carved light shaft, with Sufi inscriptions, open-palm carvings and ancient graffiti preserved in the soft stone. A staircase climbs to the cliff roof for sweeping views over the surrounding gorge.',
    ],
    practicalTip:
      'Respectful dress is required: women should wear a headscarf and a long skirt or dress; men should wear long trousers and a cap.',
    tourSlugs: ['7-day', '6-day', '1-day'],
  },
  {
    slug: 'kapamsay',
    name: 'Kapamsay Canyon',
    subtitle: 'Chalk Gorge, Mulberry Grove & Grotto',
    region: 'Tupkaragan Peninsula',
    distanceFromAktau: '125 km N of Aktau',
    coordinates: '44.415° N, 51.201° E',
    mapX: 332,
    mapY: 152,
    bestSeason: 'April to October',
    elevationOrFact: 'Sheltered canyon floor with trees, eagle nests & flint sites',
    image: '/images/locations/kapamsay.webp',
    alt: 'White chalk walls and green canyon floor of Kapamsay Gorge in Mangystau',
    seoTitle: 'Kapamsay Chalk Canyon, Mangystau: 4x4 Tours & Camping',
    seoDescription:
      'Explore white chalk cliffs, a rainwater grotto and ancient flint sites in Kapamsay Canyon near Shakpak-Ata on a 4x4 tour from Aktau.',
    shortDesc:
      'A dramatic white chalk gorge near Shakpak-Ata hiding a green grove of trees on the canyon floor, a rainwater grotto, eagle nests and prehistoric flint sites.',
    fullText: [
      'Cut sharply into the plateau near Shakpak-Ata, Kapamsay contrasts bright chalk cliffs against an unexpectedly green canyon floor nourished by seasonal rainwater.',
      'Archaeological traces along the terraces point to ancient flint-knapping workshops, while sheltered alcoves in the rock face host nesting birds of prey.',
    ],
    practicalTip:
      'Kapamsay serves as our calm, wind-sheltered Day 1 campsite on both the 6-day and 7-day expeditions.',
    tourSlugs: ['7-day', '6-day', '1-day'],
  },
  {
    slug: 'tuyesu',
    name: 'Tuyesu Sand Dunes',
    subtitle: '30-Kilometer Desert Dune Field',
    region: 'Southern Mangystau',
    distanceFromAktau: '190 km SE of Aktau',
    coordinates: '43.401° N, 53.210° E',
    mapX: 605,
    mapY: 382,
    bestSeason: 'March to November',
    elevationOrFact: '30 km long by 12 km wide wind-sculpted sand massif',
    image: '/images/locations/tuyesu.webp',
    alt: 'Golden wind-rippled crests of the Tuyesu Sand Dunes in Mangystau',
    seoTitle: 'Tuyesu Sand Dunes, Mangystau: Desert Tours from Aktau',
    seoDescription:
      'Walk the 30-kilometer golden sand dunes of Tuyesu near Senek village on a 5-day, 6-day or 7-day Mangystau 4x4 expedition.',
    shortDesc:
      'A rolling 30-by-12 km sea of golden sand dunes near Senek village, bordered by 740 hectares of protective desert shrubs and a 19th-century necropolis.',
    fullText: [
      'Stretching 30 km from southeast to northeast and 12 km across, the Tuyesu massif brings classic Sahara-style sand ridges to southern Mangystau.',
      'At the southern margin lies the village of Senek with its 19th-century necropolis (including the Nurbergen Kalishev mausoleum by master builder Dutbai Dzhandauletov) and a 740-hectare protective shrub belt established by the local geo-ecological research station to halt sand drift.',
    ],
    practicalTip:
      'Morning light casts sharp shadow lines across untouched wind ripples before daytime heat rises.',
    tourSlugs: ['7-day', '6-day', '5-day'],
  },
  {
    slug: 'kogez',
    name: 'Kogez Ethnic Village',
    subtitle: 'Traditional Yurt Camp Near Sherkala & Airakty',
    region: 'Northern Mangystau',
    distanceFromAktau: '170 km NE of Aktau',
    coordinates: '44.230° N, 52.012° E',
    mapX: 465,
    mapY: 175,
    bestSeason: 'April to October',
    elevationOrFact: 'Yurt accommodation with hot showers & restaurant',
    image: '/images/locations/kogez.webp',
    alt: 'White traditional Kazakh yurts at Kogez ethnic village below rocky hills',
    seoTitle: 'Kogez Ethnic Village Yurt Camp, Mangystau: Private Tour Add-On',
    seoDescription:
      'Stay in a traditional Kazakh yurt with hot showers and meals at Kogez ethnic village near Sherkala and Airakty during your private Mangystau tour.',
    shortDesc:
      'A stationary Kazakh yurt camp nestled in the mountainous heart of Mangystau within 80 km of Sherkala, Airakty and Torysh, equipped with hot showers, cafe and shop.',
    fullText: [
      'Kogez ethnic village gives travelers a comfortable bridge between desert camping and nomadic hospitality. Positioned within easy reach of Sherkala, Airakty and Torysh, the camp features insulated traditional yurts, separate men’s and women’s bathrooms with hot showers, a restaurant and a small supply shop.',
      'Private tour guests can upgrade a night here for $30 per person in a shared 4 to 5-bed yurt or $100 for a private VIP yurt for two (dinner and breakfast included).',
    ],
    practicalTip:
      'Yurt stays are available on private tours (2 to 7 days) and should be requested at booking during April, May and September peak weeks.',
    tourSlugs: ['7-day', '6-day', '5-day', '4-day', '3-day', '2-day'],
  },
  {
    slug: 'karatau',
    name: 'Karatau & Aktau Ridges',
    subtitle: 'Tectonic Mountain Spine of the Peninsula',
    region: 'Central Mangystau',
    distanceFromAktau: '130 km E of Aktau',
    coordinates: '44.185° N, 51.965° E',
    mapX: 440,
    mapY: 220,
    bestSeason: 'March to November',
    elevationOrFact: 'Ancient Permian-Triassic dark bedrock core',
    image: '/images/locations/karatau.webp',
    alt: 'Steep dark sedimentary ridges of the Karatau mountain range in Mangystau',
    seoTitle: 'Karatau Mountain Ridge, Mangystau: Geology & 4x4 Routes',
    seoDescription:
      'Cross the dark tectonic spine of the Karatau and Aktau mountain ranges in central Mangystau on a guided 4x4 desert route.',
    shortDesc:
      'The dark, steeply folded mountain spine running east to west across Mangystau, flanked on both sides by the pale limestone ridges of North and South Aktau.',
    fullText: [
      'Karatau forms the geological backbone of the Mangyshlak peninsula, where ancient dark bedrock pushed up to the surface between the lighter chalk chains of North and South Aktau.',
      'Separated by eroded depressions and complex valleys, the range creates the dramatic color contrast you drive through between Torysh, Sherkala and Airakty.',
    ],
    practicalTip:
      'Keep your camera ready along the passes between Kok-Kala and Airakty, where dark slate walls meet pale limestone.',
    tourSlugs: ['7-day', '6-day', '5-day', '4-day', '3-day'],
  },
];

export function getLocationBySlug(slug: string): LocationItem | undefined {
  return LOCATIONS.find((l) => l.slug === slug);
}
