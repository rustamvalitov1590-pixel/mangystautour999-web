export interface LocationItem {
  slug: string;
  name: string;
  subtitle: string;
  region: string;
  distanceFromAktau: string;
  coordinates: string;
  lat: number;
  lng: number;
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
    subtitle: 'Chalk Cliffs & Twin Fangs',
    region: 'Ustyurt Plateau',
    distanceFromAktau: '295 km SE of Aktau',
    coordinates: '43.418° N, 54.072° E',
    lat: 43.418,
    lng: 54.072,
    bestSeason: 'April to May, September to October',
    elevationOrFact: 'Chalk rock spires up to 250 m high',
    image: '/images/locations/bozzhyra.webp',
    alt: 'White chalk cliff formations of Bozzhyra on the western edge of the Ustyurt Plateau',
    seoTitle: 'Bozzhyra, Mangystau: 4x4 Tours from Aktau & Viewpoints',
    seoDescription:
      'Visit Bozzhyra upper viewpoints, Mars Panorama, Dragon Crest and the lower Fangs canyon by 4x4 from Aktau. 1-day and overnight camping tours.',
    shortDesc:
      'Western cliff edge of the Ustyurt Plateau with pale limestone walls, ancient marine fossils and two 250-meter spires called the Fangs.',
    fullText: [
      'Bozzhyra sits on the western edge of the Ustyurt Plateau, formed from sediment left by the ancient Tethys Ocean. Limestone walls and lone chalk pillars rise up to 250 meters above the basin floor.',
      'Multi-day tours stop at all three levels: the two upper viewpoints (Mars Panorama and Dragon Crest), the middle shelf, and camp on the lower floor right under the Fangs.',
    ],
    practicalTip:
      'Air on the plateau is often 10 to 15 °C colder or windier than in Aktau. Bring a windproof jacket even in summer.',
    tourSlugs: ['7-day', '6-day', '5-day', '4-day', '3-day', '2-day', '1-day'],
  },
  {
    slug: 'tuzbair',
    name: 'Tuzbair Salt Flat',
    subtitle: 'White Chalk Cliffs & Salt Basin',
    region: 'Central Mangystau',
    distanceFromAktau: '260 km E of Aktau',
    coordinates: '44.031° N, 53.268° E',
    lat: 44.031,
    lng: 53.268,
    bestSeason: 'Late April to May & Autumn',
    elevationOrFact: 'Natural chalk arch & 19th-century stone saiga traps',
    image: '/images/locations/tuzbair.webp',
    alt: 'White chalk escarpment and salt crust of Tuzbair salt flat in Mangystau',
    seoTitle: 'Tuzbair Salt Flat, Mangystau: 4x4 Tours from Aktau',
    seoDescription:
      'Drive to the Tuzbair salt flat, chalk arch and Ustyurt cliffs on a 1-day or multi-day 4x4 tour from Aktau.',
    shortDesc:
      'A wide salt flat below white Ustyurt cliffs, known for its natural chalk arch, shallow mirror water after rain and 19th-century stone aran traps.',
    fullText: [
      'Tuzbair is a large salt basin (sor) beneath vertical chalk cliffs eroded into pillars, slopes and a natural limestone arch.',
      'Near the plateau edge stand two 19th-century stone aran structures once used to herd wild saiga antelope. In late April and May, wild tulips bloom across the surrounding steppe.',
    ],
    practicalTip:
      'Sunlight bounces hard off the white salt crust in summer, and winter winds blow across the open basin. Pack sunglasses and sunscreen.',
    tourSlugs: ['7-day', '6-day', '5-day', '4-day', '1-day'],
  },
  {
    slug: 'torysh',
    name: 'Torysh Valley of Spheres',
    subtitle: 'Field of Stone Concretions',
    region: 'Northern Mangystau',
    distanceFromAktau: '115 km NE of Aktau',
    coordinates: '44.324° N, 51.608° E',
    lat: 44.324,
    lng: 51.608,
    bestSeason: 'March to November',
    elevationOrFact: 'Round rock nodules up to 4 m wide',
    image: '/images/locations/torysh.webp',
    alt: 'Spherical stone concretions scattered across the Torysh steppe in Mangystau',
    seoTitle: 'Torysh Valley of Balls, Mangystau: Stone Spheres 4x4 Tours',
    seoDescription:
      'See thousands of round stone concretions up to 4 meters across in Torysh Valley on a 1-day or multi-day 4x4 tour from Aktau.',
    shortDesc:
      'Thousands of round and oval stone nodules up to four meters across sitting in open steppe clay and sand.',
    fullText: [
      'Torysh contains thousands of spherical and oval stone concretions measuring up to four meters wide. Geologists have studied how these radial mineral nodules grew around central cores in Jurassic clay and sandy rock for more than 250 years.',
      'Some spheres are hard and crystalline; others have cracked open from weather, showing layered rock rings inside.',
    ],
    practicalTip:
      'Torysh sits on the northern road with Kok-Kala, Sherkala and Airakty, so it is the first stop on almost every multi-day loop.',
    tourSlugs: ['7-day', '6-day', '5-day', '4-day', '3-day', '2-day', '1-day'],
  },
  {
    slug: 'airakty',
    name: 'Airakty Valley of Castles',
    subtitle: 'Chalk Towers & Rock Carvings',
    region: 'Northern Mangystau',
    distanceFromAktau: '175 km NE of Aktau',
    coordinates: '44.178° N, 52.142° E',
    lat: 44.178,
    lng: 52.142,
    bestSeason: 'April to May & September to October',
    elevationOrFact: 'Petroglyphs of camels, horses & mouflons',
    image: '/images/locations/airakty.webp',
    alt: 'Chalk remnant peaks of Airakty Valley of Castles at sunset in Mangystau',
    seoTitle: 'Airakty Valley of Castles, Mangystau: 4x4 Tours & Camping',
    seoDescription:
      'Visit the castle-shaped chalk peaks and ancient rock carvings of Airakty Valley on a 4x4 tour from Aktau.',
    shortDesc:
      'Remnant limestone peaks shaped like towers and walls, with old rock engravings of camels, horses and wild sheep along the slopes.',
    fullText: [
      'Locals call Airakty the Valley of Castles because its steep chalk remnants stand like towers and colonnades across the valley floor.',
      'Rock faces along the ridge hold carvings left by early hunters and herders showing camels, horses and mouflons. Spring brings green grass and steppe flowers around our campsite.',
    ],
    practicalTip:
      'Kogez yurt camp is a 15-minute drive away if private tour guests want hot showers and a bed instead of a tent for Night 1.',
    tourSlugs: ['7-day', '6-day', '5-day', '4-day', '3-day', '2-day', '1-day'],
  },
  {
    slug: 'kyzylkup',
    name: 'Kyzylkup (Tiramisu)',
    subtitle: 'Red & White Layered Chalk Hills',
    region: 'Southern Mangystau',
    distanceFromAktau: '265 km SE of Aktau',
    coordinates: '43.469° N, 53.681° E',
    lat: 43.469,
    lng: 53.681,
    bestSeason: 'March to November',
    elevationOrFact: 'Red iron-clay and white chalk strata',
    image: '/images/locations/kyzylkup.webp',
    alt: 'Red and white striped sedimentary hills of Kyzylkup Tiramisu Canyon',
    seoTitle: 'Kyzylkup Tiramisu Canyon, Mangystau: Tours from Aktau',
    seoDescription:
      'Visit the red-and-white striped chalk hills of Kyzylkup (Tiramisu) near Mount Bokty on a Mangystau 4x4 tour.',
    shortDesc:
      'Striped low hills of white chalk and red iron-rich clay north of Mount Bokty, nicknamed Tiramisu for their flat colored bands.',
    fullText: [
      'Just north of Mount Bokty, Kyzylkup exposes clean horizontal layers of white marine chalk and red iron-bearing clay.',
      'A newer access road brings the outer ridge into reach for 1-day tours, while multi-day routes drive deeper into the valley to pitch camp for sunset.',
    ],
    practicalTip:
      'The red clay stripes show up strongest in the last two hours before sunset.',
    tourSlugs: ['7-day', '6-day', '5-day', '4-day', '3-day', '2-day', '1-day'],
  },
  {
    slug: 'mount-bokty',
    name: 'Mount Bokty',
    subtitle: '165-Meter Mesa on the 1,000 Tenge Note',
    region: 'Southern Mangystau',
    distanceFromAktau: '260 km SE of Aktau',
    coordinates: '43.391° N, 53.635° E',
    lat: 43.391,
    lng: 53.635,
    bestSeason: 'Dry weather, March to November',
    elevationOrFact: '165 m isolated layered mesa',
    image: '/images/locations/mount-bokty.webp',
    alt: 'Isolated layered mesa of Mount Bokty rising above the Mangystau plain',
    seoTitle: 'Mount Bokty, Mangystau: 4x4 Tours from Aktau',
    seoDescription:
      'See 165-meter Mount Bokty on a 4x4 tour through southern Mangystau combined with Kyzylkup and Bozzhyra.',
    shortDesc:
      'A lone 165-meter layered mesa rising from a flat salt basin, shaped like a boat from one side and a stepped pyramid from the other.',
    fullText: [
      'Mount Bokty stands alone on a flat salt plain inside the Mangystau reserve, rising roughly 165 meters above the desert floor. Its silhouette is printed on Kazakhstan’s 1,000 tenge banknote.',
      'Bands of white chalk, cream limestone and pale red clay sit along the route between Kyzylkup and Bozzhyra.',
    ],
    practicalTip:
      'The track around Bokty crosses flat clay ground. If it rains, vehicles skip Bokty because wet clay turns impassable.',
    tourSlugs: ['7-day', '6-day', '5-day', '4-day', '3-day', '2-day', '1-day'],
  },
  {
    slug: 'ybykty-sai',
    name: 'Ybykty-Sai Gorge',
    subtitle: 'Honeycomb Limestone Slot Canyon',
    region: 'Central Mangystau',
    distanceFromAktau: '145 km E of Aktau',
    coordinates: '43.920° N, 52.425° E',
    lat: 43.92,
    lng: 52.425,
    bestSeason: 'March to November',
    elevationOrFact: '3 to 6 m pitted limestone walls',
    image: '/images/locations/ybykty-sai.webp',
    alt: 'Honeycomb weathered limestone walls inside Ybykty-Sai Gorge',
    seoTitle: 'Ybykty-Sai Gorge, Mangystau: 4x4 Tours from Aktau',
    seoDescription:
      'Walk between the pitted 3 to 6 meter limestone walls of Ybykty-Sai Gorge on a 1-day or multi-day 4x4 tour from Aktau.',
    shortDesc:
      'A short, narrow slot canyon whose 3 to 6 meter limestone walls are weathered by wind and water into coral and honeycomb patterns.',
    fullText: [
      'Ybykty-Sai runs for only a few hundred meters and narrows to roughly one meter wide at its tightest point, but its 3 to 6 meter walls are covered in deep pitted limestone lacework.',
      'The rock layers date back 41 to 66 million years to the Paleogene period.',
    ],
    practicalTip:
      'At 145 km from Aktau, Ybykty-Sai pairs easily with Karaman-Ata mosque on our shortest 1-day Route 6.',
    tourSlugs: ['7-day', '6-day', '5-day', '4-day', '1-day'],
  },
  {
    slug: 'shakpak-ata',
    name: 'Shakpak-Ata Mosque',
    subtitle: '10th to 13th Century Underground Mosque',
    region: 'Tupkaragan Peninsula',
    distanceFromAktau: '130 km N of Aktau',
    coordinates: '44.439° N, 51.132° E',
    lat: 44.439,
    lng: 51.132,
    bestSeason: 'Year-round',
    elevationOrFact: 'Oldest rock-cut architectural monument in Western Kazakhstan',
    image: '/images/locations/shakpak-ata.webp',
    alt: 'Cliffside entrance to the rock-cut Shakpak-Ata underground mosque',
    seoTitle: 'Shakpak-Ata Underground Mosque, Mangystau: Tours from Aktau',
    seoDescription:
      'Visit Shakpak-Ata, the oldest rock-cut underground mosque in Western Kazakhstan, on a 1-day or multi-day 4x4 tour.',
    shortDesc:
      'A cross-shaped underground mosque carved straight into solid chalk rock between the 10th and 13th centuries, next to an old stone necropolis.',
    fullText: [
      'Carved into a limestone cape on the Tupkaragan Peninsula, Shakpak-Ata is the oldest surviving architectural monument in Western Kazakhstan.',
      'Four vaulted chambers meet under a round light shaft cut through the rock ceiling, with old Arabic inscriptions and carved open hands along the walls. Stairs lead up onto the cliff roof above the gorge.',
    ],
    practicalTip:
      'Mosque dress code applies: women wear a headscarf and a long skirt or dress; men wear long trousers and a cap.',
    tourSlugs: ['7-day', '6-day', '1-day'],
  },
  {
    slug: 'kapamsay',
    name: 'Kapamsay Canyon',
    subtitle: 'Chalk Gorge, Trees & Grotto',
    region: 'Tupkaragan Peninsula',
    distanceFromAktau: '125 km N of Aktau',
    coordinates: '44.415° N, 51.201° E',
    lat: 44.415,
    lng: 51.201,
    bestSeason: 'April to October',
    elevationOrFact: 'Sheltered canyon floor with trees, grotto & flint sites',
    image: '/images/locations/kapamsay.webp',
    alt: 'White chalk walls and trees on the floor of Kapamsay Canyon in Mangystau',
    seoTitle: 'Kapamsay Canyon, Mangystau: 4x4 Tours & Camping',
    seoDescription:
      'Visit the white chalk walls, rainwater grotto and tree grove of Kapamsay Canyon near Shakpak-Ata on a 4x4 tour from Aktau.',
    shortDesc:
      'A steep white chalk gorge near Shakpak-Ata with trees growing on the shaded floor, a rainwater grotto, eagle nests and prehistoric flint sites.',
    fullText: [
      'Cutting into the limestone plateau next to Shakpak-Ata, Kapamsay holds a narrow grove of mulberry and steppe trees fed by trapped rainwater.',
      'Old flint fragments along the canyon terraces mark prehistoric tool-making sites, and rock shelves high on the walls hold eagle nests.',
    ],
    practicalTip:
      'The canyon walls block steppe wind well, making Kapamsay our Day 1 campsite on 6-day and 7-day tours.',
    tourSlugs: ['7-day', '6-day', '1-day'],
  },
  {
    slug: 'tuyesu',
    name: 'Tuyesu Sand Dunes',
    subtitle: '30-Kilometer Sand Massif',
    region: 'Southern Mangystau',
    distanceFromAktau: '190 km SE of Aktau',
    coordinates: '43.401° N, 53.210° E',
    lat: 43.401,
    lng: 53.21,
    bestSeason: 'March to November',
    elevationOrFact: '30 km long by 12 km wide dune field',
    image: '/images/locations/tuyesu.webp',
    alt: 'Wind-rippled sand ridges of the Tuyesu Dunes in Mangystau',
    seoTitle: 'Tuyesu Sand Dunes, Mangystau: 4x4 Tours from Aktau',
    seoDescription:
      'Walk the 30-kilometer Tuyesu sand dunes near Senek village on a 5-day, 6-day or 7-day Mangystau 4x4 tour.',
    shortDesc:
      'A 30-by-12 km belt of open sand dunes near Senek village, bordered by 740 hectares of planted shrubs and a 19th-century necropolis.',
    fullText: [
      'Tuyesu stretches 30 km from southeast to northeast and 12 km across, forming the largest open sand dune field on our Mangystau routes.',
      'At the southern edge sits Senek village with its 19th-century necropolis (including the Nurbergen Kalishev mausoleum by master builder Dutbai Dzhandauletov) and a 740-hectare shrub belt planted by the local geo-ecological research station to keep sand out of the village.',
    ],
    practicalTip:
      'Morning stops catch cool sand and clean wind ripples before midday heat builds.',
    tourSlugs: ['7-day', '6-day', '5-day'],
  },
  {
    slug: 'kogez',
    name: 'Kogez Ethnic Village',
    subtitle: 'Yurt Camp Near Sherkala & Airakty',
    region: 'Northern Mangystau',
    distanceFromAktau: '170 km NE of Aktau',
    coordinates: '44.230° N, 52.012° E',
    lat: 44.23,
    lng: 52.012,
    bestSeason: 'April to October',
    elevationOrFact: 'Traditional yurts, hot showers & cafe',
    image: '/images/locations/kogez.webp',
    alt: 'White Kazakh yurts at Kogez ethnic village below rocky hills',
    seoTitle: 'Kogez Ethnic Village Yurt Camp, Mangystau: Private Tour Add-On',
    seoDescription:
      'Book a shared or private Kazakh yurt with hot showers and meals at Kogez ethnic village near Sherkala and Airakty on a private tour.',
    shortDesc:
      'A stationary Kazakh yurt camp within 80 km of Sherkala, Airakty and Torysh, with hot showers, separate restrooms, a cafe and a small shop.',
    fullText: [
      'Kogez sits in the hilly center of Mangystau close to Sherkala, Airakty and Torysh. The camp offers insulated yurts, men’s and women’s showers and toilets, a restaurant and a basic supply shop.',
      'On private multi-day tours, you can swap a tent night for a bed in a shared 4 to 5-person yurt ($30/person incl. dinner and breakfast) or a private VIP yurt for two ($100, twin or double bed).',
    ],
    practicalTip:
      'Yurts are only available on private tours and sell out early in April, May and September. Mention it when booking.',
    tourSlugs: ['7-day', '6-day', '5-day', '4-day', '3-day', '2-day'],
  },
  {
    slug: 'karatau',
    name: 'Karatau & Aktau Ridges',
    subtitle: 'Central Mountain Spine of Mangyshlak',
    region: 'Central Mangystau',
    distanceFromAktau: '130 km E of Aktau',
    coordinates: '44.185° N, 51.965° E',
    lat: 44.185,
    lng: 51.965,
    bestSeason: 'March to November',
    elevationOrFact: 'Dark Permian-Triassic bedrock core between chalk chains',
    image: '/images/locations/karatau.webp',
    alt: 'Dark sedimentary slopes of the Karatau mountain range in Mangystau',
    seoTitle: 'Karatau Mountain Range, Mangystau: 4x4 Routes from Aktau',
    seoDescription:
      'Drive through the dark Karatau mountain spine and white Aktau ridges in central Mangystau on a guided 4x4 tour.',
    shortDesc:
      'A steep dark mountain spine running east to west across the peninsula, flanked on both sides by the pale chalk chains of North and South Aktau.',
    fullText: [
      'Karatau is the rocky core of the Mangyshlak peninsula, where older dark bedrock pushed up between the pale limestone ridges of North and South Aktau.',
      'Deep valleys separate the ranges, giving the road between Torysh, Kok-Kala and Airakty sharp shifts from dark slate hills to white chalk cliffs.',
    ],
    practicalTip:
      'Sit by a window on Day 1 between Kok-Kala and Airakty; the pass crosses straight through both dark and white ridges.',
    tourSlugs: ['7-day', '6-day', '5-day', '4-day', '3-day'],
  },
];

export function getLocationBySlug(slug: string): LocationItem | undefined {
  return LOCATIONS.find((l) => l.slug === slug);
}
