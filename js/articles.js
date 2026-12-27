/* Knowledge articles. In the text: "## " starts a heading, "- " a list item, **word** is bold.
   Change status to "reviewed" after an expert has checked an article. */
window.ARTICLES = {
  "what-are-honeybees": {
    category: "bees",
    image: "bees-on-frames.jpg",
    date: "2026-12-25",
    status: "reviewed",
    order: 1,
    references: [
      {"title": "ICIMOD: Beekeeping Training for Farmers in the Himalaya", "url": "https://lib.icimod.org/record/27080"},
      {"title": "FAO: Pollination publications", "url": "https://www.fao.org/pollination/resources/publications/2/en"}
    ],
    en: {
      title: "What Are Honeybees?",
      description: "An introduction to honeybees and why they matter.",
      author: "Editorial draft",
      body: `
Honeybees are social insects that live in colonies, build comb from wax and store honey as food.

## Honeybees found in Nepal

- **Apis cerana**, the Asian hive bee, is native and kept in hives, especially in the hills.
- **Apis mellifera**, the European honeybee, was introduced and is widely used in commercial beekeeping.
- **Apis dorsata** and **Apis laboriosa** are large wild bees that build open combs on trees and cliffs.
- **Apis florea** is a small wild honeybee.

## Why bees are important

Bees carry pollen between flowers, which helps many crops and wild plants set seed and fruit. Beekeeping can also provide honey, wax and income for families.
`
    },
    ne: {
      title: "मौरी के हो?",
      description: "मौरीको परिचय र यसको महत्त्व।",
      author: "सम्पादकीय मस्यौदा",
      body: `
मौरी समूहमा बस्ने सामाजिक कीरा हो। यसले मैनको चाका बनाउँछ र आहारका रूपमा मह जम्मा गर्छ।

## नेपालमा पाइने मौरी

- **सेराना (Apis cerana)** रैथाने घरमौरी हो, जुन विशेष गरी पहाडमा घारमा पालिन्छ।
- **मेलिफेरा (Apis mellifera)** बाहिरबाट भित्र्याइएको युरोपेली मौरी हो, व्यावसायिक पालनमा धेरै प्रयोग हुन्छ।
- **डोर्सटा** र **लेबोरिओसा** रूख र भिरमा खुला चाका बनाउने ठूला जङ्गली मौरी हुन्।
- **फ्लोरिया** सानो जङ्गली मौरी हो।

## मौरी किन महत्त्वपूर्ण छ

मौरीले एक फूलको पराग अर्कोमा पुर्‍याउँछ, जसले धेरै बाली र वनस्पतिमा दाना र फल लाग्न मद्दत गर्छ। मौरीपालनबाट मह, मैन र पारिवारिक आम्दानी पनि हुन्छ।
`
    },
  },
  "colony-members": {
    category: "bees",
    image: "bees-closeup.jpg",
    date: "2026-12-25",
    status: "reviewed",
    order: 2,
    references: [
      {"title": "ICIMOD: Beekeeping Training for Farmers in the Himalaya", "url": "https://lib.icimod.org/record/27080"},
      {"title": "ICIMOD: Queen Rearing in Apis cerana (Nepali)", "url": "https://lib.icimod.org/records/sdeg2-x9186"}
    ],
    en: {
      title: "The Honeybee Colony: Queen, Workers and Drones",
      description: "Who lives in a colony and what each does.",
      author: "Editorial draft",
      body: `
A colony works as one unit. It has one laying queen, many worker bees and, in some seasons, drones.

## Queen bee

The queen is the mother of the colony. Her main work is laying eggs. Chemical signals from her help keep the colony organised.

## Worker bees

Workers are female. As they age they usually clean cells, feed young bees, build comb, guard the entrance and finally forage for nectar, pollen and water.

## Drone bees

Drones are male. Their role is to mate with queens. Colonies often remove drones when food is scarce.

## The comb

Comb cells hold eggs and developing young (brood), as well as stored pollen and honey.
`
    },
    ne: {
      title: "मौरीको गोला: रानी, कर्मी र भाले",
      description: "गोलामा को-को हुन्छन् र के काम गर्छन्।",
      author: "सम्पादकीय मस्यौदा",
      body: `
गोला एउटै इकाईझैँ काम गर्छ। यसमा एउटा अण्डा पार्ने रानी, धेरै कर्मी र केही मौसममा भाले मौरी हुन्छन्।

## रानी मौरी

रानी गोलाकी आमा हो। यसको मुख्य काम अण्डा पार्नु हो। रानीले निकाल्ने रासायनिक सङ्केतले गोलालाई व्यवस्थित राख्न मद्दत गर्छ।

## कर्मी मौरी

कर्मी पोथी हुन्। उमेरअनुसार तिनले सामान्यतया कोठा सफा गर्ने, बच्चालाई खुवाउने, चाका बनाउने, ढोका रुँग्ने र अन्त्यमा पुष्परस, पराग र पानी ल्याउने काम गर्छन्।

## भाले मौरी

भालेको काम रानीसँग समागम गर्नु हो। आहार कम हुँदा गोलाले भालेलाई प्रायः बाहिर निकाल्छ।

## चाका

चाकाका कोठामा अण्डा र बच्चा (ब्रुड) तथा जम्मा गरिएको पराग र मह रहन्छन्।
`
    },
  },
  "colony-lifecycle": {
    category: "bees",
    image: "bees-at-entrance.jpg",
    date: "2026-12-25",
    status: "reviewed",
    order: 3,
    references: [
      {"title": "ICIMOD: Beekeeping Training for Farmers in the Himalaya", "url": "https://lib.icimod.org/record/27080"}
    ],
    en: {
      title: "The Life Cycle of a Bee Colony",
      description: "How individual bees develop and how colonies change through the year.",
      author: "Editorial draft",
      body: `
## From egg to adult

Each bee passes through four stages: egg, larva, pupa and adult. An egg hatches after about three days. In Apis mellifera a worker emerges about three weeks after the egg is laid, a queen sooner and a drone later. Timing differs between species and with conditions.

## Growth and reproduction

When flowers are plentiful the colony grows. A crowded colony may raise new queens and **swarm**: part of the colony leaves with a queen to make a new home.

## Difficult periods

In times of cold, rain or few flowers, brood rearing slows and the colony depends on stored food. Apis cerana colonies may **abscond**, leaving the hive completely, when disturbed or short of food.
`
    },
    ne: {
      title: "मौरी गोलाको जीवनचक्र",
      description: "मौरी कसरी हुर्कन्छ र वर्षभरि गोला कसरी बदलिन्छ।",
      author: "सम्पादकीय मस्यौदा",
      body: `
## अण्डादेखि वयस्कसम्म

हरेक मौरी अण्डा, लार्भा, प्युपा र वयस्क गरी चार अवस्थाबाट गुज्रन्छ। अण्डा करिब तीन दिनमा कोरलिन्छ। मेलिफेरामा अण्डा पारेको करिब तीन हप्तामा कर्मी निस्कन्छ, रानी त्योभन्दा छिटो र भाले ढिलो निस्कन्छ। जात र अवस्थाअनुसार समय फरक पर्छ।

## वृद्धि र वंश विस्तार

फूल प्रशस्त हुँदा गोला बढ्छ। भीड भएको गोलाले नयाँ रानी हुर्काएर **हुल निस्कन** सक्छ, अर्थात् गोलाको एक भाग रानीसहित नयाँ घर खोज्न जान्छ।

## कठिन समय

जाडो, लगातार वर्षा वा फूल कम हुँदा बच्चा हुर्काउने काम घट्छ र गोला जम्मा आहारमा निर्भर हुन्छ। सेराना मौरी धेरै खलबल वा आहार अभावमा घार नै छाडेर जान (**भाग्न**) सक्छ।
`
    },
  },
  "getting-started": {
    category: "beekeeping",
    image: "colonies.jpg",
    date: "2026-12-25",
    status: "reviewed",
    order: 4,
    references: [
      {"title": "ICIMOD: Beekeeping Training for Farmers in the Himalaya", "url": "https://lib.icimod.org/record/27080"}
    ],
    en: {
      title: "Introduction to Beekeeping and Starting a Colony",
      description: "First steps before keeping bees.",
      author: "Editorial draft",
      body: `
Beekeeping is the care of honeybee colonies for pollination, honey and other hive products.

## Before you start

- Learn from an experienced beekeeper or a training programme.
- Check that nobody at home is at special risk from stings.
- Choose a site with flowering plants and clean water, shaded from strong sun and safe from flooding.
- Keep hives away from busy paths and heavily sprayed fields.

## Establishing a colony

Beginners usually obtain a healthy colony from an experienced beekeeper. Check that it has a laying queen, brood in several stages, enough food and no obvious signs of disease. Choose a time when flowers are available, move hives carefully with ventilation, and disturb the colony little for the first few days.
`
    },
    ne: {
      title: "मौरीपालनको परिचय र गोला स्थापना",
      description: "मौरी पाल्नुअघिका पहिला कदम।",
      author: "सम्पादकीय मस्यौदा",
      body: `
परागसेचन, मह र अन्य उत्पादनका लागि मौरीको गोला स्याहार्नु मौरीपालन हो।

## सुरु गर्नुअघि

- अनुभवी मौरीपालक वा तालिमबाट सिक्नुहोस्।
- घरमा कसैलाई मौरीको टोकाइबाट विशेष जोखिम छ कि बुझ्नुहोस्।
- फूल र सफा पानी भएको, चर्को घामबाट छहारी र बाढीबाट सुरक्षित ठाउँ रोज्नुहोस्।
- घारलाई धेरै हिँडडुल हुने बाटो र धेरै विषादी छर्ने खेतबाट टाढा राख्नुहोस्।

## गोला स्थापना

नयाँ पालकले सामान्यतया अनुभवी पालकबाट स्वस्थ गोला लिन्छन्। अण्डा पार्ने रानी, विभिन्न अवस्थाका बच्चा, पर्याप्त आहार र रोगका स्पष्ट लक्षण नभएको जाँच्नुहोस्। फूल उपलब्ध हुने समय रोज्नुहोस्, हावा छिर्ने गरी घार सावधानीले सार्नुहोस् र पहिलो केही दिन गोलालाई कम चलाउनुहोस्।
`
    },
  },
  "hives-and-equipment": {
    category: "beekeeping",
    image: "new-hive.jpg",
    date: "2026-12-25",
    status: "reviewed",
    order: 5,
    references: [
      {"title": "ICIMOD: Beekeeping Training for Farmers in the Himalaya", "url": "https://lib.icimod.org/record/27080"}
    ],
    en: {
      title: "Beehive Types and Equipment",
      description: "Common hives and tools used by beekeepers.",
      author: "Editorial draft",
      body: `
## Types of hive

- **Traditional log and wall hives** are low in cost but make inspection difficult.
- **Top-bar hives** let combs be lifted individually.
- **Movable-frame hives** hold comb in frames, which makes inspection and honey extraction easier. Sizes differ for Apis cerana and Apis mellifera.

## Basic equipment

- Veil and protective clothing
- Smoker, used gently to calm bees
- Hive tool and bee brush
- Feeder
- Uncapping knife, honey extractor, strainer and food-safe containers

Keep tools clean and avoid moving unwashed equipment between healthy and sick colonies.
`
    },
    ne: {
      title: "मौरीका घार र सामग्री",
      description: "मौरीपालनमा प्रयोग हुने घार र औजार।",
      author: "सम्पादकीय मस्यौदा",
      body: `
## घारका प्रकार

- **परम्परागत मुढे र भित्ते घार** सस्ता हुन्छन् तर निरीक्षण गर्न गाह्रो हुन्छ।
- **टपबार घार** मा चाका एक-एक गरी उठाउन सकिन्छ।
- **चल फ्रेम भएको आधुनिक घार** मा निरीक्षण र मह निकाल्न सजिलो हुन्छ। सेराना र मेलिफेराका लागि नाप फरक हुन्छ।

## आधारभूत सामग्री

- जालीदार टोपी र सुरक्षात्मक लुगा
- मौरी शान्त पार्न हल्का धुवाँ दिने धुवाँदानी
- घार औजार र मौरी ब्रस
- आहार दिने भाँडो
- मैन काट्ने चक्कु, मह निकाल्ने मेसिन, छान्ने जाली र खाद्य-सुरक्षित भाँडा

औजार सफा राख्नुहोस् र रोगी गोलाको सामान नधोई स्वस्थ गोलामा प्रयोग नगर्नुहोस्।
`
    },
  },
  "inspection-and-management": {
    category: "beekeeping",
    image: "smoker-card.jpg",
    date: "2026-12-25",
    status: "reviewed",
    order: 6,
    references: [
      {"title": "ICIMOD: Beekeeping Training for Farmers in the Himalaya", "url": "https://lib.icimod.org/record/27080"}
    ],
    en: {
      title: "Hive Inspection, Feeding and Seasonal Management",
      description: "Looking after a colony through the year.",
      author: "Editorial draft",
      body: `
## Inspection

Inspect on a calm, warm day and work gently. Look for eggs or young brood (a sign of a laying queen), food stores, enough space, and signs of pests or disease. Avoid opening hives more than needed.

## Feeding

When flowers are scarce a colony may need supplementary sugar syrup. Feed inside the hive, avoid spilling, and do not feed syrup when honey is being gathered for harvest.

## Through the seasons

- **Before the main flowering:** check the queen and give space.
- **During honey flow:** add room and watch for swarming.
- **Monsoon:** keep hives dry and ventilated, and check food.
- **Winter:** reduce draughts and make sure stores are sufficient.

Flowering calendars differ greatly between the Terai and the hills, so follow local experience.
`
    },
    ne: {
      title: "घार निरीक्षण, आहार र मौसमी व्यवस्थापन",
      description: "वर्षभरि गोलाको हेरचाह।",
      author: "सम्पादकीय मस्यौदा",
      body: `
## निरीक्षण

शान्त र न्यानो दिनमा बिस्तारै निरीक्षण गर्नुहोस्। अण्डा वा साना बच्चा (रानीले अण्डा पारिरहेको सङ्केत), आहार, पर्याप्त ठाउँ र रोग वा कीराका लक्षण हेर्नुहोस्। आवश्यकताभन्दा बढी घार नखोल्नुहोस्।

## आहार

फूल कम हुँदा गोलालाई थप चिनीको चास्नी चाहिन सक्छ। घारभित्रै दिनुहोस्, नपोख्नुहोस् र काढ्नका लागि मह जम्मा भइरहेको बेला चास्नी नदिनुहोस्।

## मौसमअनुसार

- **मुख्य फूल फुल्नुअघि:** रानी जाँच्नुहोस् र ठाउँ दिनुहोस्।
- **महको मौसममा:** ठाउँ थप्नुहोस् र हुल निस्कने सङ्केत हेर्नुहोस्।
- **वर्षायाम:** घार सुख्खा र हावादार राख्नुहोस्, आहार जाँच्नुहोस्।
- **जाडो:** चिसो हावा रोक्नुहोस् र आहार पर्याप्त भएको पक्का गर्नुहोस्।

तराई र पहाडमा फूल फुल्ने समय धेरै फरक हुन्छ, त्यसैले स्थानीय अनुभव पछ्याउनुहोस्।
`
    },
  },
  "honey-harvest-and-storage": {
    category: "beekeeping",
    image: "hero.jpg",
    date: "2026-12-25",
    status: "reviewed",
    order: 7,
    references: [
      {"title": "ICIMOD: Beekeeping Training for Farmers in the Himalaya", "url": "https://lib.icimod.org/record/27080"}
    ],
    en: {
      title: "Honey Harvesting and Storage",
      description: "Harvesting with care and keeping honey clean.",
      author: "Editorial draft",
      body: `
## Harvesting

- Harvest mainly capped comb, which indicates the honey is ripe.
- Never take comb with brood, and leave enough food for the colony.
- Work with clean tools, away from dust and smoke.
- Do not harvest honey from colonies recently treated with chemicals unless the waiting period has passed.

## Storage

Honey absorbs moisture and may ferment if it is too wet. The international Codex standard generally limits moisture to 20 percent. Store honey in clean, dry, food-safe containers with tight lids, away from heat and direct sun. Crystallisation is natural.

**Do not give honey to babies under 12 months**, because of the risk of infant botulism.
`
    },
    ne: {
      title: "मह काढ्ने र भण्डारण",
      description: "सावधानीले मह काढ्ने र सफा राख्ने तरिका।",
      author: "सम्पादकीय मस्यौदा",
      body: `
## मह काढ्ने

- मुख्य रूपमा टालिएको चाका काढ्नुहोस्, त्यो मह पाकेको सङ्केत हो।
- बच्चा भएको चाका ननिकाल्नुहोस् र गोलालाई पुग्ने आहार छाड्नुहोस्।
- धुलो र धुवाँबाट टाढा, सफा औजारले काम गर्नुहोस्।
- हालै रसायनले उपचार गरिएको गोलाबाट तोकिएको पर्खने अवधि नसकी मह ननिकाल्नुहोस्।

## भण्डारण

महले ओस सोस्छ र पानी धेरै भए गल्न (किण्वन हुन) सक्छ। अन्तर्राष्ट्रिय कोडेक्स मापदण्डले सामान्यतया पानीको मात्रा २० प्रतिशतमा सीमित गर्छ। सफा, सुख्खा, बिर्को कस्सिने खाद्य-सुरक्षित भाँडामा ताप र घामबाट टाढा राख्नुहोस्। मह जम्नु स्वाभाविक हो।

**१२ महिनाभन्दा साना बालबालिकालाई मह नदिनुहोस्**, किनकि इन्फ्यान्ट बोटुलिज्मको जोखिम हुन्छ।
`
    },
  },
  "pollination-and-crops": {
    category: "pollination",
    image: "bees-on-frames.jpg",
    date: "2026-12-25",
    status: "reviewed",
    order: 8,
    references: [
      {"title": "FAO: Pollination publications", "url": "https://www.fao.org/pollination/resources/publications/2/en"}
    ],
    en: {
      title: "Bee Pollination and Agriculture",
      description: "How bees and crops support each other.",
      author: "Editorial draft",
      body: `
## What is pollination?

Pollination is the movement of pollen from the male part of a flower to the female part. Bees do this as they collect nectar and pollen.

## Bees and crops

Many fruit, vegetable, oilseed and seed crops benefit from insect pollination. Examples include mustard, buckwheat, apple, citrus, cucumber and pumpkin. Crops provide bees with food in return. How much a crop benefits depends on the variety, weather and the other pollinators present.

## Working together

- Place healthy colonies near crops at flowering time.
- Avoid spraying pesticides on open flowers.
- Tell neighbouring beekeepers before any necessary spraying.
- Keep a variety of flowering plants around the farm.
`
    },
    ne: {
      title: "मौरी परागसेचन र कृषि",
      description: "मौरी र बाली कसरी एक-अर्काका सहयोगी हुन्।",
      author: "सम्पादकीय मस्यौदा",
      body: `
## परागसेचन के हो?

फूलको भाले भागबाट पोथी भागमा पराग पुग्नु परागसेचन हो। पुष्परस र पराग जम्मा गर्दा मौरीले यो काम गर्छ।

## मौरी र बाली

धेरै फलफूल, तरकारी, तेलहन र बीउ बालीलाई कीराद्वारा हुने परागसेचनबाट फाइदा हुन्छ। तोरी, फापर, स्याउ, सुन्तला जात, काँक्रो र फर्सी यसका उदाहरण हुन्। बालीले मौरीलाई आहार दिन्छ। कति फाइदा हुन्छ भन्ने जात, मौसम र अन्य परागसेचकमा भर पर्छ।

## मिलेर काम गरौँ

- फूल फुल्ने बेला बालीनजिक स्वस्थ गोला राख्नुहोस्।
- फुलेको फूलमा विषादी नछर्नुहोस्।
- विषादी छर्नै परे पहिले नजिकका मौरीपालकलाई खबर गर्नुहोस्।
- फार्म वरपर विभिन्न फूल फुल्ने वनस्पति जोगाउनुहोस्।
`
    },
  },
  "beekeeping-in-nepal": {
    category: "pollination",
    image: "hive-stacks.jpg",
    date: "2026-12-25",
    status: "reviewed",
    order: 9,
    references: [
      {"title": "ICIMOD: Beekeeping Training for Farmers in the Himalaya", "url": "https://lib.icimod.org/record/27080"}
    ],
    en: {
      title: "Beekeeping Opportunities in Nepal",
      description: "Why beekeeping suits many parts of Nepal, and what to consider.",
      author: "Editorial draft",
      body: `
Nepal's range of altitude and vegetation gives bees different flowering seasons. Beekeeping needs little land and can sit alongside farming.

## Possible opportunities

- Honey and beeswax
- Raising colonies and queens
- Pollination support for crops
- Equipment making, training and local services

## Challenges to plan for

Seasonal shortage of forage, pests and diseases, pesticide exposure, transport and access to markets can all affect results. Start small, keep records and get local advice before investing. Earnings are not guaranteed.
`
    },
    ne: {
      title: "नेपालमा मौरीपालनका अवसर",
      description: "नेपालका धेरै भागमा मौरीपालन किन उपयुक्त छ र के विचार गर्ने।",
      author: "सम्पादकीय मस्यौदा",
      body: `
नेपालको फरक-फरक उचाइ र वनस्पतिले मौरीलाई विभिन्न समयमा फूल उपलब्ध गराउँछ। मौरीपालनलाई थोरै जग्गा चाहिन्छ र खेतीसँगै गर्न सकिन्छ।

## सम्भावित अवसर

- मह र मैन
- गोला र रानी उत्पादन
- बालीमा परागसेचन सहयोग
- सामग्री निर्माण, तालिम र स्थानीय सेवा

## सोच्नुपर्ने चुनौती

मौसमी चरन अभाव, रोग र कीरा, विषादी, ढुवानी र बजार पहुँचले नतिजामा असर पार्न सक्छन्। सानोबाट सुरु गर्नुहोस्, अभिलेख राख्नुहोस् र लगानीअघि स्थानीय सल्लाह लिनुहोस्। आम्दानीको ग्यारेन्टी हुँदैन।
`
    },
  },
  "bee-health": {
    category: "health",
    image: "honeycomb-closeup.jpg",
    date: "2026-12-25",
    status: "reviewed",
    order: 10,
    references: [
      {"title": "FAO: Honey bee diseases and pests, a practical guide", "url": "https://openknowledge.fao.org/items/73af12ee-b21b-4dd7-a0a5-6e9701cfbb2a"},
      {"title": "ICIMOD: Beekeeping Training for Farmers in the Himalaya", "url": "https://lib.icimod.org/record/27080"}
    ],
    en: {
      title: "Bee Pests, Diseases and Colony Health",
      description: "Recognising problems early and handling bees safely.",
      author: "Editorial draft",
      body: `
## Common problems

- **Mites:** Varroa and Tropilaelaps
- **Other pests:** wax moths and hornets
- **Brood diseases:** American and European foulbrood, chalkbrood and sacbrood (including Thai sacbrood in Apis cerana)
- **Adult bee disease:** nosemosis

## Warning signs

Patchy brood, sunken or punctured cappings, unusual smell, deformed or crawling bees, or a sudden fall in numbers.

## Prevention

Keep colonies strong and fed, replace old comb, clean tools, check any new colony before placing it near others, and keep records.

## Responsible treatment

Get a proper diagnosis first. Use only approved products, follow the label and waiting periods, and do not use antibiotics without professional advice. Report suspected serious disease to agriculture or veterinary officers.

## Safe handling

Wear protection and move calmly. Trouble breathing, swelling of the face or throat, or fainting after a sting is an emergency: get medical help immediately.
`
    },
    ne: {
      title: "मौरीका रोग, कीरा र गोलाको स्वास्थ्य",
      description: "समस्या चाँडै पहिचान गर्ने र सुरक्षित तरिकाले काम गर्ने।",
      author: "सम्पादकीय मस्यौदा",
      body: `
## सामान्य समस्या

- **सुलसुले:** भरोआ र ट्रोपिलेलाप्स
- **अन्य शत्रु:** मैन पुतली र अरिङ्गाल
- **बच्चाका रोग:** अमेरिकन र युरोपियन फाउलब्रुड, चकब्रुड र स्याकब्रुड (सेरानामा थाई स्याकब्रुडसमेत)
- **वयस्क मौरीको रोग:** नोसेमा

## चेतावनी सङ्केत

छिटपुट बच्चा, धसिएका वा प्वाल परेका टालो, असामान्य गन्ध, विकृत वा घस्रने मौरी, वा सङ्ख्या अचानक घट्नु।

## रोकथाम

गोला बलियो र आहारयुक्त राख्नुहोस्, पुरानो चाका बदल्नुहोस्, औजार सफा गर्नुहोस्, नयाँ गोला अरूनजिक राख्नुअघि जाँच्नुहोस् र अभिलेख राख्नुहोस्।

## जिम्मेवार उपचार

पहिले सही रोग पहिचान गराउनुहोस्। स्वीकृत औषधि मात्र प्रयोग गर्नुहोस्, लेबल र पर्खने अवधि पालना गर्नुहोस् र प्राविधिकको सल्लाहबिना एन्टिबायोटिक प्रयोग नगर्नुहोस्। गम्भीर रोगको शङ्का लागे कृषि वा पशु सेवाका प्राविधिकलाई खबर गर्नुहोस्।

## सुरक्षित काम

सुरक्षात्मक लुगा लगाउनुहोस् र शान्त भएर काम गर्नुहोस्। मौरीले टोकेपछि सास फेर्न गाह्रो, अनुहार वा घाँटी सुन्निने वा बेहोस हुने भए यो आपत्काल हो: तुरुन्त चिकित्सकीय सहायता लिनुहोस्।
`
    },
  }
};
